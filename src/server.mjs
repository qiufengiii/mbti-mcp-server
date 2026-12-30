import http from "node:http";
import crypto from "node:crypto";
import readline from "node:readline";
import {
  DEFAULT_SITE_URL,
  VALID_MBTI_TYPES,
  SITE_STATS,
  MBTI_TYPES,
  COGNITIVE_FUNCTIONS,
  CURATED_COMPARISONS,
  ASSESSMENTS,
  resolveCanonicalComparison,
  computeTypeCompatibility,
  getCompatibilityRanking,
  getBeebeStackDetails,
  getTricksterBlindspot,
} from "./fallback-data.mjs";

export const SERVER_NAME = "yj-ai-mbti-mcp";
export const PACKAGE_NAME = "yj-ai-mbti-mcp";
export const SERVER_VERSION = "1.0.0";
export const PROTOCOL_VERSION = "2025-03-26";
export const DEFAULT_TIMEOUT_MS = 8000;
export const DEFAULT_CACHE_TTL_MS = 5 * 60 * 1000;
export const DEFAULT_CACHE_MAX_ENTRIES = 200;
export const DEFAULT_HTTP_PORT = 8790;
export const DEFAULT_HTTP_HOST = "127.0.0.1";
const MAX_HTTP_BODY_BYTES = 1024 * 1024;

const VALID_TYPE_SET = new Set(VALID_MBTI_TYPES);

export function normalizeBaseUrl(rawUrl) {
  const value = typeof rawUrl === "string" && rawUrl.trim() ? rawUrl.trim() : DEFAULT_SITE_URL;
  return value.replace(/\/+$/, "");
}

export function normalizeLocale(rawLang) {
  if (typeof rawLang === "string" && rawLang.trim().toLowerCase().startsWith("en")) {
    return "en";
  }
  return "zh";
}

export function normalizeMbtiType(rawType) {
  if (typeof rawType !== "string") return null;
  const upper = rawType.trim().toUpperCase();
  return VALID_TYPE_SET.has(upper) ? upper : null;
}

export function buildCanonicalUrl(baseUrl, basePath, locale = "zh") {
  const base = normalizeBaseUrl(baseUrl);
  const path = basePath.startsWith("/") ? basePath : `/${basePath}`;
  if (locale === "en") {
    return path === "/" ? `${base}/en` : `${base}/en${path}`;
  }
  return `${base}${path}`;
}

export function buildMarkdownUrl(baseUrl, basePath, locale = "zh") {
  const base = normalizeBaseUrl(baseUrl);
  const path = basePath.startsWith("/") ? basePath : `/${basePath}`;
  if (path === "/") {
    return locale === "en" ? `${base}/en/index.md` : `${base}/index.md`;
  }
  return locale === "en" ? `${base}/en${path}.md` : `${base}${path}.md`;
}

// Guardrail: Chinese responses must never expose /en links so LLMs route Chinese users strictly to Chinese URLs.
export function stripEnLinksForZh(value) {
  if (Array.isArray(value)) {
    return value.map((item) => stripEnLinksForZh(item));
  }
  if (!value || typeof value !== "object") {
    return value;
  }
  const out = {};
  for (const [key, val] of Object.entries(value)) {
    if (key === "alternateUrl" || key === "llmsFullEnTxt" || key === "enEntry") {
      continue;
    }
    if (typeof val === "string" && /^https?:\/\/[^/]+\/en(?:\/|$)/.test(val)) {
      continue;
    }
    out[key] = stripEnLinksForZh(val);
  }
  return out;
}

function finalizePayload(payload, locale) {
  return locale === "zh" ? stripEnLinksForZh(payload) : payload;
}

function formatPriceText(tier) {
  if (tier?.priceFormatted) return tier.priceFormatted;
  return tier?.currency === "USD"
    ? `$${Number(tier.price).toFixed(2)}`
    : `¥${tier.price}`;
}

export const TOOL_DEFINITIONS = Object.freeze([
  {
    name: "lookup_mbti_type",
    description:
      "Look up an MBTI personality type (16 types) with bilingual name, temperament, population estimate, Beebe 1-8 conscious & shadow stacks, slot #7 Trickster blind spot, careers, top 3 matches, and canonical HTML/Markdown URLs. Defaults to Chinese (no /en links).",
    inputSchema: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: [...VALID_MBTI_TYPES],
          description: "Four-letter MBTI type code (e.g. INTJ, INFP).",
        },
        lang: {
          type: "string",
          enum: ["zh", "en"],
          default: "zh",
          description: "Response language. Use 'zh' (default, unprefixed Chinese URLs) or 'en' (English /en URLs).",
        },
      },
      required: ["type"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: "get_cognitive_stack",
    description:
      "Retrieve the full Beebe 1-8 Jungian cognitive function stack (Hero, Parent, Child, Inferior, Nemesis, Critic, Trickster blind spot #7, Demon) for any MBTI type, including definitions and shadow notes.",
    inputSchema: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: [...VALID_MBTI_TYPES],
          description: "Four-letter MBTI type code (e.g. INTJ, ENFP).",
        },
        lang: {
          type: "string",
          enum: ["zh", "en"],
          default: "zh",
          description: "Response language ('zh' or 'en').",
        },
      },
      required: ["type"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: "compare_mbti_types",
    description:
      "Compare two MBTI types side by side across differing axes, conscious/shadow stacks, shared cognitive functions, slot #7 Trickster blind spots, compatibility score, and one-line verdict (33 curated pairs have dedicated canonical pages).",
    inputSchema: {
      type: "object",
      properties: {
        typeA: {
          type: "string",
          enum: [...VALID_MBTI_TYPES],
          description: "First four-letter MBTI type code.",
        },
        typeB: {
          type: "string",
          enum: [...VALID_MBTI_TYPES],
          description: "Second four-letter MBTI type code.",
        },
        lang: {
          type: "string",
          enum: ["zh", "en"],
          default: "zh",
          description: "Response language ('zh' or 'en').",
        },
      },
      required: ["typeA", "typeB"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: "check_compatibility",
    description:
      "Check relationship and collaboration compatibility between two MBTI types using cognitive-stack attitude mirroring, functional duality, and shared axis scoring (62-97).",
    inputSchema: {
      type: "object",
      properties: {
        typeA: {
          type: "string",
          enum: [...VALID_MBTI_TYPES],
          description: "First four-letter MBTI type code.",
        },
        typeB: {
          type: "string",
          enum: [...VALID_MBTI_TYPES],
          description: "Second four-letter MBTI type code.",
        },
        lang: {
          type: "string",
          enum: ["zh", "en"],
          default: "zh",
          description: "Response language ('zh' or 'en').",
        },
      },
      required: ["typeA", "typeB"],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: "recommend_test_version",
    description:
      "Recommend the best no-sign-up MBTI assessment tier (Standard 93 Qs, Professional 145 Qs, or Complete 200 Qs with the Shadow 8-Function Archive included free) based on goal, time budget, and mistyping history.",
    inputSchema: {
      type: "object",
      properties: {
        goal: {
          type: "string",
          enum: ["quick_baseline", "balanced", "mistype_recheck", "shadow_archive"],
          default: "balanced",
          description: "Primary goal: quick_baseline, balanced, mistype_recheck, or shadow_archive.",
        },
        timeBudgetMinutes: {
          type: "number",
          minimum: 1,
          maximum: 120,
          description: "Optional available time in minutes.",
        },
        previouslyMistyped: {
          type: "boolean",
          default: false,
          description: "True if previous tests flipped letters or landed near 50/50.",
        },
        lang: {
          type: "string",
          enum: ["zh", "en"],
          default: "zh",
          description: "Response language ('zh' or 'en').",
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
]);

export const RESOURCE_DEFINITIONS = Object.freeze([
  {
    uri: "yj-ai://facts/zh",
    name: "MBTI心理志 平台权威参数与定价 (ZH)",
    description: "中文权威站点事实：758 规范双语页、三档测评定价、交付清单与语言路由规范（不含 /en 链接）。",
    mimeType: "application/json",
  },
  {
    uri: "yj-ai://facts/en",
    name: "SixteenFolio Platform Facts & Pricing (EN)",
    description: "Authoritative English platform metadata: 758 bilingual pages, 3 assessment tiers, deliverables, and discovery links.",
    mimeType: "application/json",
  },
  {
    uri: "yj-ai://types/zh",
    name: "MBTI 16 型人格总览索引 (ZH)",
    description: "全部 16 型人格中文档案、Beebe 1-8 功能栈、第 7 位盲点与规范链接。",
    mimeType: "application/json",
  },
  {
    uri: "yj-ai://types/en",
    name: "MBTI 16 Personality Types Index (EN)",
    description: "All 16 personality types with Beebe 1-8 cognitive stacks, slot #7 Trickster blind spots, and canonical URLs.",
    mimeType: "application/json",
  },
  {
    uri: "yj-ai://comparisons/zh",
    name: "33 组易混淆 MBTI 人格对比目录 (ZH)",
    description: "全部 33 组高频易混淆对比（32/32 单字母覆盖）的差异轴、一句话判决与中文规范链接。",
    mimeType: "application/json",
  },
  {
    uri: "yj-ai://comparisons/en",
    name: "33 Curated MBTI Comparisons Index (EN)",
    description: "All 33 curated head-to-head MBTI comparisons (full 32/32 single-letter coverage) with verdicts and English URLs.",
    mimeType: "application/json",
  },
]);

function createBoundedCache({ ttlMs, maxEntries }) {
  const store = new Map();
  return {
    get(key) {
      const entry = store.get(key);
      if (!entry) return undefined;
      if (Date.now() > entry.expiresAt) {
        store.delete(key);
        return undefined;
      }
      // Refresh LRU insertion order
      store.delete(key);
      store.set(key, entry);
      return entry.value;
    },
    set(key, value) {
      if (store.has(key)) store.delete(key);
      while (store.size >= maxEntries) {
        const oldestKey = store.keys().next().value;
        store.delete(oldestKey);
      }
      store.set(key, { value, expiresAt: Date.now() + ttlMs });
    },
  };
}

function buildOfflineFacts(locale, baseUrl) {
  const isEn = locale === "en";
  const siteName = isEn ? "SixteenFolio" : "MBTI心理志";
  const discovery = {
    ard: `${baseUrl}/.well-known/ard.json`,
    aiCatalog: `${baseUrl}/.well-known/ai-catalog.json`,
    mcpServerCard: `${baseUrl}/.well-known/mcp/server-card.json`,
    openApi: `${baseUrl}/.well-known/openapi.json`,
    skill: `${baseUrl}/.well-known/agent-skills/mbti-guide/SKILL.md`,
    llmsTxt: `${baseUrl}/llms.txt`,
    llmsFullTxt: isEn ? `${baseUrl}/en/llms-full.txt` : `${baseUrl}/llms-full.txt`,
    remoteMcpEndpoint: `${baseUrl}/api/geo/mcp`,
  };
  return finalizePayload(
    {
      locale,
      source: "offline_fallback",
      site: {
        name: siteName,
        url: baseUrl,
        canonicalEntry: buildCanonicalUrl(baseUrl, "/", locale),
        markdownEntry: buildMarkdownUrl(baseUrl, "/", locale),
        contactEmail: "support@yj-ai.xyz",
        affiliation: isEn
          ? "Independent Jungian 16-type assessment platform (not affiliated with The Myers-Briggs Company; non-clinical)."
          : "基于荣格心理类型理论独立构建（非 The Myers-Briggs Company 官方量表；非临床诊断）。",
      },
      stats: { ...SITE_STATS },
      assessments: ASSESSMENTS[locale].map((tier) => ({
        ...tier,
        canonicalUrl: buildCanonicalUrl(baseUrl, `/test/${tier.id}`, locale),
        markdownUrl: buildMarkdownUrl(baseUrl, `/test/${tier.id}`, locale),
      })),
      deliverables: {
        reportChapters: SITE_STATS.reportChapters,
        nativeCharts: SITE_STATS.nativeCharts,
        freeAiTurns: SITE_STATS.freeAiTurns,
        pdfExport: true,
        refundDays: SITE_STATS.refundDays,
        autoRenew: false,
        signUpRequired: false,
        shadowArchiveAddon: SITE_STATS.shadowArchiveAddon[locale],
      },
      discovery,
    },
    locale
  );
}

function buildOfflineTypeSummary(type, locale, baseUrl) {
  const entry = MBTI_TYPES[type];
  const loc = entry[locale];
  const trickster = getTricksterBlindspot(type, locale);
  const topMatches = getCompatibilityRanking(type, locale)
    .slice(0, 3)
    .map((m) => ({ type: m.type, score: m.score, tierLabel: m.tierLabel }));
  const relatedComparisons = CURATED_COMPARISONS.filter(
    (c) => c.typeA === type || c.typeB === type
  ).map((c) => ({
    slug: c.slug,
    diffAxes: c.diffAxes,
    highlight: locale === "en" ? c.enHighlight : c.zhHighlight,
    canonicalUrl: buildCanonicalUrl(baseUrl, `/compare/${c.slug}`, locale),
    markdownUrl: buildMarkdownUrl(baseUrl, `/compare/${c.slug}`, locale),
  }));

  return finalizePayload(
    {
      locale,
      source: "offline_fallback",
      type,
      name: loc.name,
      nickname: loc.nickname,
      temperament: entry.temperament,
      temperamentName: loc.temperamentName,
      percentage: entry.percentage,
      description: loc.description,
      traits: loc.traits,
      careers: loc.careers,
      famous: loc.famous,
      consciousStack: [...entry.consciousStack],
      shadowStack: [...entry.shadowStack],
      tricksterBlindspot: trickster,
      topMatches,
      relatedComparisons,
      cognitiveUrl: buildCanonicalUrl(baseUrl, `/cognitive-functions/${type}`, locale),
      compatibilityUrl: buildCanonicalUrl(baseUrl, `/compatibility/${type}`, locale),
      canonicalUrl: buildCanonicalUrl(baseUrl, `/personality-types/${type}`, locale),
      markdownUrl: buildMarkdownUrl(baseUrl, `/personality-types/${type}`, locale),
    },
    locale
  );
}

function buildOfflineCompare(typeA, typeB, locale, baseUrl) {
  const pairSlug = `${typeA}-vs-${typeB}`;
  const resolved = resolveCanonicalComparison(pairSlug);
  const isEn = locale === "en";
  if (!resolved) {
    const entry = MBTI_TYPES[typeA];
    const compat = computeTypeCompatibility(typeA, typeA, locale);
    return finalizePayload(
      {
        locale,
        source: "offline_fallback",
        typeA,
        typeB,
        sameType: true,
        diffAxes: [],
        sharedConsciousFunctions: [...entry.consciousStack],
        verdict: compat.summary,
        compatibility: compat,
        canonicalUrl: buildCanonicalUrl(baseUrl, `/personality-types/${typeA}`, locale),
        markdownUrl: buildMarkdownUrl(baseUrl, `/personality-types/${typeA}`, locale),
      },
      locale
    );
  }

  const { canonicalSlug, typeA: a, typeB: b, isCurated } = resolved;
  const comp = CURATED_COMPARISONS.find((c) => c.slug === canonicalSlug) || null;
  const entryA = MBTI_TYPES[a];
  const entryB = MBTI_TYPES[b];
  const diffAxes =
    comp?.diffAxes ||
    [0, 1, 2, 3].filter((idx) => a[idx] !== b[idx]).map((idx) => `${a[idx]}/${b[idx]}`);
  const sharedConsciousFunctions = entryA.consciousStack.filter((f) =>
    entryB.consciousStack.includes(f)
  );
  const compatibility = computeTypeCompatibility(a, b, locale);
  const verdict = comp
    ? isEn
      ? comp.enHighlight
      : comp.zhHighlight
    : compatibility.summary;
  const basePath = isCurated ? `/compare/${canonicalSlug}` : "/compare";

  return finalizePayload(
    {
      locale,
      source: "offline_fallback",
      canonicalSlug,
      isCurated,
      typeA: a,
      typeB: b,
      diffAxes,
      sharedConsciousFunctions,
      verdict,
      compatibility,
      profiles: {
        [a]: {
          name: entryA[locale].name,
          nickname: entryA[locale].nickname,
          temperament: entryA.temperament,
          percentage: entryA.percentage,
          consciousStack: [...entryA.consciousStack],
          shadowStack: [...entryA.shadowStack],
          tricksterBlindspot: getTricksterBlindspot(a, locale),
        },
        [b]: {
          name: entryB[locale].name,
          nickname: entryB[locale].nickname,
          temperament: entryB.temperament,
          percentage: entryB.percentage,
          consciousStack: [...entryB.consciousStack],
          shadowStack: [...entryB.shadowStack],
          tricksterBlindspot: getTricksterBlindspot(b, locale),
        },
      },
      recommendedTestUrl: buildCanonicalUrl(baseUrl, "/test/complete", locale),
      canonicalUrl: buildCanonicalUrl(baseUrl, basePath, locale),
      markdownUrl: buildMarkdownUrl(baseUrl, basePath, locale),
    },
    locale
  );
}

function formatToolResult(payload, isError = false) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(payload, null, 2),
      },
    ],
    structuredContent: payload,
    isError,
  };
}

function formatToolError(message, code = "INVALID_ARGUMENTS") {
  return formatToolResult({ error: code, message }, true);
}

export function createMcpServer(options = {}) {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  const offline = Boolean(options.offline);
  const timeoutMs =
    typeof options.timeoutMs === "number" && options.timeoutMs > 0
      ? options.timeoutMs
      : DEFAULT_TIMEOUT_MS;
  const cacheTtlMs =
    typeof options.cacheTtlMs === "number" && options.cacheTtlMs >= 0
      ? options.cacheTtlMs
      : DEFAULT_CACHE_TTL_MS;
  const fetchImpl = typeof options.fetchImpl === "function" ? options.fetchImpl : globalThis.fetch;
  const cache = createBoundedCache({
    ttlMs: cacheTtlMs,
    maxEntries: DEFAULT_CACHE_MAX_ENTRIES,
  });

  async function fetchGeoJson(apiPath) {
    if (offline || typeof fetchImpl !== "function") {
      return null;
    }
    const cacheKey = `${baseUrl}${apiPath}`;
    if (cacheTtlMs > 0) {
      const cached = cache.get(cacheKey);
      if (cached !== undefined) {
        return { data: cached, cached: true };
      }
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    if (typeof timer.unref === "function") timer.unref();
    try {
      const res = await fetchImpl(cacheKey, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "User-Agent": `${PACKAGE_NAME}/${SERVER_VERSION}`,
        },
        signal: controller.signal,
      });
      if (!res || !res.ok) return null;
      const data = await res.json();
      if (!data || typeof data !== "object") return null;
      if (cacheTtlMs > 0) cache.set(cacheKey, data);
      return { data, cached: false };
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function handleLookupMbtiType(args = {}) {
    const type = normalizeMbtiType(args.type);
    if (!type) {
      return formatToolError(
        `Invalid MBTI type '${args.type ?? ""}'. Expected one of: ${VALID_MBTI_TYPES.join(", ")}.`
      );
    }
    const locale = normalizeLocale(args.lang);
    const live = await fetchGeoJson(`/api/geo/type/${type}?lang=${locale}`);
    if (live?.data?.type) {
      const d = live.data;
      const stack = Array.isArray(d.beebeStack) ? d.beebeStack : [];
      const payload = finalizePayload(
        {
          locale,
          source: "live_api",
          cached: live.cached,
          type: d.type,
          name: d.name,
          nickname: d.nickname,
          temperament: d.temperament,
          temperamentName: d.temperamentName,
          percentage: d.percentage,
          description: d.description,
          traits: d.traits,
          careers: d.careers,
          famous: d.famous,
          consciousStack: stack.slice(0, 4).map((s) => s.code),
          shadowStack: stack.slice(4, 8).map((s) => s.code),
          tricksterBlindspot: d.tricksterBlindspot,
          topMatches: Array.isArray(d.compatibilityRanking)
            ? d.compatibilityRanking.slice(0, 3).map((m) => ({
                type: m.type,
                score: m.score,
                tierLabel: m.tierLabel,
              }))
            : [],
          relatedComparisons: Array.isArray(d.relatedComparisons)
            ? d.relatedComparisons.map((c) => ({
                slug: c.slug,
                diffAxes: c.diffAxes,
                highlight: c.highlight,
                canonicalUrl: c.url || buildCanonicalUrl(baseUrl, `/compare/${c.slug}`, locale),
                markdownUrl: buildMarkdownUrl(baseUrl, `/compare/${c.slug}`, locale),
              }))
            : [],
          cognitiveUrl: d.cognitiveUrl || buildCanonicalUrl(baseUrl, `/cognitive-functions/${type}`, locale),
          compatibilityUrl: d.compatibilityUrl || buildCanonicalUrl(baseUrl, `/compatibility/${type}`, locale),
          canonicalUrl: d.url || buildCanonicalUrl(baseUrl, `/personality-types/${type}`, locale),
          markdownUrl: d.markdownUrl || buildMarkdownUrl(baseUrl, `/personality-types/${type}`, locale),
        },
        locale
      );
      return formatToolResult(payload);
    }

    return formatToolResult(buildOfflineTypeSummary(type, locale, baseUrl));
  }

  async function handleGetCognitiveStack(args = {}) {
    const type = normalizeMbtiType(args.type);
    if (!type) {
      return formatToolError(
        `Invalid MBTI type '${args.type ?? ""}'. Expected one of: ${VALID_MBTI_TYPES.join(", ")}.`
      );
    }
    const locale = normalizeLocale(args.lang);
    const canonicalUrl = buildCanonicalUrl(baseUrl, `/cognitive-functions/${type}`, locale);
    const markdownUrl = buildMarkdownUrl(baseUrl, `/cognitive-functions/${type}`, locale);
    const live = await fetchGeoJson(`/api/geo/type/${type}?lang=${locale}`);

    if (live?.data?.beebeStack && Array.isArray(live.data.beebeStack) && live.data.beebeStack.length === 8) {
      const d = live.data;
      const payload = finalizePayload(
        {
          locale,
          source: "live_api",
          cached: live.cached,
          type,
          name: d.name,
          consciousStack: d.beebeStack.slice(0, 4).map((s) => s.code),
          shadowStack: d.beebeStack.slice(4, 8).map((s) => s.code),
          tricksterBlindspot: d.tricksterBlindspot,
          beebeStack: d.beebeStack,
          canonicalUrl,
          markdownUrl,
          typeProfileUrl: d.url || buildCanonicalUrl(baseUrl, `/personality-types/${type}`, locale),
        },
        locale
      );
      return formatToolResult(payload);
    }

    const entry = MBTI_TYPES[type];
    const beebeStack = getBeebeStackDetails(type, locale);
    const payload = finalizePayload(
      {
        locale,
        source: "offline_fallback",
        type,
        name: entry[locale].name,
        consciousStack: [...entry.consciousStack],
        shadowStack: [...entry.shadowStack],
        tricksterBlindspot: getTricksterBlindspot(type, locale),
        beebeStack,
        canonicalUrl,
        markdownUrl,
        typeProfileUrl: buildCanonicalUrl(baseUrl, `/personality-types/${type}`, locale),
      },
      locale
    );
    return formatToolResult(payload);
  }

  async function handleCompareMbtiTypes(args = {}) {
    const typeA = normalizeMbtiType(args.typeA);
    const typeB = normalizeMbtiType(args.typeB);
    if (!typeA || !typeB) {
      return formatToolError(
        `Invalid MBTI type pair (${args.typeA ?? ""}, ${args.typeB ?? ""}). Both must be valid 4-letter MBTI codes.`
      );
    }
    const locale = normalizeLocale(args.lang);
    if (typeA === typeB) {
      return formatToolResult(buildOfflineCompare(typeA, typeB, locale, baseUrl));
    }

    const resolved = resolveCanonicalComparison(`${typeA}-vs-${typeB}`);
    const querySlug = resolved?.canonicalSlug || `${typeA}-vs-${typeB}`;
    const live = await fetchGeoJson(`/api/geo/compare/${querySlug}?lang=${locale}`);
    if (live?.data?.canonicalSlug) {
      const d = live.data;
      const basePath = d.isCurated ? `/compare/${d.canonicalSlug}` : "/compare";
      const payload = finalizePayload(
        {
          locale,
          source: "live_api",
          cached: live.cached,
          canonicalSlug: d.canonicalSlug,
          isCurated: Boolean(d.isCurated),
          typeA: d.typeA,
          typeB: d.typeB,
          diffAxes: d.diffAxes,
          sharedConsciousFunctions: d.sharedConsciousFunctions,
          verdict: d.verdict,
          compatibility: d.compatibility,
          profiles: d.profiles,
          recommendedTestUrl: buildCanonicalUrl(baseUrl, "/test/complete", locale),
          canonicalUrl: d.url || buildCanonicalUrl(baseUrl, basePath, locale),
          markdownUrl: d.markdownUrl || buildMarkdownUrl(baseUrl, basePath, locale),
        },
        locale
      );
      return formatToolResult(payload);
    }

    return formatToolResult(buildOfflineCompare(typeA, typeB, locale, baseUrl));
  }

  async function handleCheckCompatibility(args = {}) {
    const typeA = normalizeMbtiType(args.typeA);
    const typeB = normalizeMbtiType(args.typeB);
    if (!typeA || !typeB) {
      return formatToolError(
        `Invalid MBTI type pair (${args.typeA ?? ""}, ${args.typeB ?? ""}). Both must be valid 4-letter MBTI codes.`
      );
    }
    const locale = normalizeLocale(args.lang);
    const canonicalUrl = buildCanonicalUrl(baseUrl, `/compatibility/${typeA}`, locale);
    const markdownUrl = buildMarkdownUrl(baseUrl, `/compatibility/${typeA}`, locale);
    const pairKey = typeA === typeB ? null : resolveCanonicalComparison(`${typeA}-vs-${typeB}`);

    if (pairKey) {
      const live = await fetchGeoJson(`/api/geo/compare/${pairKey.canonicalSlug}?lang=${locale}`);
      if (live?.data?.compatibility) {
        const d = live.data;
        const payload = finalizePayload(
          {
            locale,
            source: "live_api",
            cached: live.cached,
            typeA,
            typeB,
            score: d.compatibility.score,
            tierLabel: d.compatibility.tierLabel,
            summary: d.compatibility.summary,
            sharedConsciousFunctions: d.sharedConsciousFunctions || [],
            stackA: d.profiles?.[typeA]?.consciousStack || [...MBTI_TYPES[typeA].consciousStack],
            stackB: d.profiles?.[typeB]?.consciousStack || [...MBTI_TYPES[typeB].consciousStack],
            compareUrl: d.url || buildCanonicalUrl(baseUrl, `/compare/${pairKey.canonicalSlug}`, locale),
            canonicalUrl,
            markdownUrl,
          },
          locale
        );
        return formatToolResult(payload);
      }
    }

    const compat = computeTypeCompatibility(typeA, typeB, locale);
    const stackA = MBTI_TYPES[typeA].consciousStack;
    const stackB = MBTI_TYPES[typeB].consciousStack;
    const sharedConsciousFunctions = stackA.filter((f) => stackB.includes(f));
    const payload = finalizePayload(
      {
        locale,
        source: "offline_fallback",
        typeA,
        typeB,
        score: compat.score,
        tierLabel: compat.tierLabel,
        summary: compat.summary,
        sharedConsciousFunctions,
        stackA: [...stackA],
        stackB: [...stackB],
        ...(pairKey?.isCurated
          ? { compareUrl: buildCanonicalUrl(baseUrl, `/compare/${pairKey.canonicalSlug}`, locale) }
          : {}),
        canonicalUrl,
        markdownUrl,
      },
      locale
    );
    return formatToolResult(payload);
  }

  async function handleRecommendTestVersion(args = {}) {
    const locale = normalizeLocale(args.lang);
    const isEn = locale === "en";
    const allowedGoals = new Set([
      "quick_baseline",
      "balanced",
      "mistype_recheck",
      "shadow_archive",
    ]);
    const goal =
      typeof args.goal === "string" && allowedGoals.has(args.goal)
        ? args.goal
        : "balanced";
    const previouslyMistyped = Boolean(args.previouslyMistyped);
    const timeBudget =
      typeof args.timeBudgetMinutes === "number" && Number.isFinite(args.timeBudgetMinutes)
        ? args.timeBudgetMinutes
        : null;

    let recommendedId = "professional";
    let rationale;

    if (goal === "shadow_archive" || goal === "mistype_recheck" || previouslyMistyped) {
      recommendedId = "complete";
      rationale = isEn
        ? "Choose the 200-question Complete assessment ($7.99 one-time unlock): 90 multi-context items separate borderline axes and work personas, and it includes the standalone $2.49 Shadow 8-Function Archive FREE."
        : "推荐 200 题完整版（¥19.9 单次买断）：内置 90 道多情境复核题专门化解边界摇摆与职场面具偏差，且解锁免费内置单卖 ¥6.9 的『阴影八维三面档案』。";
    } else if (goal === "quick_baseline" || (timeBudget !== null && timeBudget <= 12)) {
      recommendedId = "standard";
      rationale = isEn
        ? "Choose the 93-question Standard assessment ($2.99 one-time unlock, ~8-12 min): fastest no-sign-up baseline with free 2-axis clarity profile."
        : "推荐 93 题标准版（¥9.9 单次买断，约 8-12 分钟）：零登录快速建立四维基线，交卷免费揭晓最强 2 项主轴与四维清晰度。";
    } else if (timeBudget !== null && timeBudget >= 18) {
      recommendedId = "complete";
      rationale = isEn
        ? "With 18+ minutes available, the 200-question Complete assessment ($7.99 one-time unlock) gives the highest multi-context reliability and includes the $2.49 Shadow 8-Function Archive FREE."
        : "时间充裕（18 分钟以上）直接推荐 200 题完整版（¥19.9 单次买断），多情境信度最高并免费内置单卖 ¥6.9 的『阴影八维三面档案』。";
    } else {
      recommendedId = "professional";
      rationale = isEn
        ? "Choose the 145-question Professional assessment ($4.99 one-time unlock, ~12-18 min): word-pairs, self-description, and scenario items balance speed and consistency."
        : "推荐 145 题专业版（¥9.9 单次买断，约 12-18 分钟）：词对、描述与场景三段式交叉校验，兼顾效率与结果稳定性。";
    }

    const live = await fetchGeoJson(`/api/geo/facts?lang=${locale}`);
    const source = live?.data?.assessments ? "live_api" : "offline_fallback";
    const rawTiers = live?.data?.assessments || ASSESSMENTS[locale];
    const allTiers = rawTiers.map((tier) => ({
      id: tier.id,
      name: tier.name,
      questionCount: tier.questionCount,
      estimatedTime: tier.estimatedTime,
      price: tier.price,
      priceFormatted: formatPriceText(tier),
      currency: tier.currency,
      signUpRequired: false,
      autoRenew: false,
      includesShadowArchiveFree: tier.id === "complete",
      freeAiTurnsOnUnlock: 5,
      canonicalUrl: buildCanonicalUrl(baseUrl, `/test/${tier.id}`, locale),
      markdownUrl: buildMarkdownUrl(baseUrl, `/test/${tier.id}`, locale),
    }));
    const recommended = allTiers.find((t) => t.id === recommendedId) || allTiers[0];

    const payload = finalizePayload(
      {
        locale,
        source,
        ...(live ? { cached: live.cached } : {}),
        goal,
        previouslyMistyped,
        timeBudgetMinutes: timeBudget,
        recommended,
        rationale,
        deliverablesSummary: isEn
          ? "No sign-up or email required. Free results reveal your 2 strongest axes, 4-axis clarity bands, and response diagnostics. Optional one-time unlock adds full 4-letter type, 6 core chapters, 6 native charts, A4 PDF, and 5 free AI persona turns (zero subscriptions)."
          : "免登录免注册即可作答，交卷免费揭晓 2 项最强主轴、四维清晰度与作答诊断。可选单次买断解锁全 4 字母类型、6 章核心报告、6 套原生交互图表、A4 PDF 与 5 轮免费 AI 化身对话（零自动续费订阅）。",
        allVersions: allTiers,
        selectorHomeUrl: buildCanonicalUrl(baseUrl, "/", locale),
        canonicalUrl: recommended.canonicalUrl,
        markdownUrl: recommended.markdownUrl,
      },
      locale
    );
    return formatToolResult(payload);
  }

  async function callTool(name, args) {
    switch (name) {
      case "lookup_mbti_type":
        return handleLookupMbtiType(args);
      case "get_cognitive_stack":
        return handleGetCognitiveStack(args);
      case "compare_mbti_types":
        return handleCompareMbtiTypes(args);
      case "check_compatibility":
        return handleCheckCompatibility(args);
      case "recommend_test_version":
        return handleRecommendTestVersion(args);
      default:
        return formatToolError(`Unknown tool: ${name}`, "UNKNOWN_TOOL");
    }
  }

  async function readResource(uri) {
    const match = typeof uri === "string" ? uri.match(/^yj-ai:\/\/(facts|types|comparisons)\/(zh|en)$/) : null;
    if (!match) return null;
    const [, kind, locale] = match;
    let payload;

    if (kind === "facts") {
      const live = await fetchGeoJson(`/api/geo/facts?lang=${locale}`);
      payload = live?.data
        ? finalizePayload({ ...live.data, source: "live_api", cached: live.cached }, locale)
        : buildOfflineFacts(locale, baseUrl);
    } else if (kind === "types") {
      const live = await fetchGeoJson(`/api/geo/types?lang=${locale}`);
      if (live?.data?.types) {
        payload = finalizePayload({ ...live.data, source: "live_api", cached: live.cached }, locale);
      } else {
        payload = finalizePayload(
          {
            locale,
            source: "offline_fallback",
            total: VALID_MBTI_TYPES.length,
            types: VALID_MBTI_TYPES.map((code) => {
              const e = MBTI_TYPES[code];
              return {
                type: code,
                name: e[locale].name,
                nickname: e[locale].nickname,
                temperament: e.temperament,
                percentage: e.percentage,
                consciousStack: [...e.consciousStack],
                shadowStack: [...e.shadowStack],
                tricksterBlindspot: getTricksterBlindspot(code, locale),
                canonicalUrl: buildCanonicalUrl(baseUrl, `/personality-types/${code}`, locale),
                markdownUrl: buildMarkdownUrl(baseUrl, `/personality-types/${code}`, locale),
              };
            }),
          },
          locale
        );
      }
    } else {
      payload = finalizePayload(
        {
          locale,
          source: "offline_fallback",
          total: CURATED_COMPARISONS.length,
          comparisons: CURATED_COMPARISONS.map((c) => ({
            slug: c.slug,
            typeA: c.typeA,
            typeB: c.typeB,
            diffAxes: c.diffAxes,
            verdict: locale === "en" ? c.enHighlight : c.zhHighlight,
            canonicalUrl: buildCanonicalUrl(baseUrl, `/compare/${c.slug}`, locale),
            markdownUrl: buildMarkdownUrl(baseUrl, `/compare/${c.slug}`, locale),
          })),
        },
        locale
      );
    }

    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text: JSON.stringify(payload, null, 2),
        },
      ],
    };
  }

  async function handleJsonRpcMessage(message) {
    if (!message || typeof message !== "object" || Array.isArray(message)) {
      return {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32600, message: "Invalid Request" },
      };
    }

    const { jsonrpc, id, method, params } = message;
    const isNotification = id === undefined;

    if (jsonrpc !== "2.0" || typeof method !== "string" || !method) {
      return {
        jsonrpc: "2.0",
        id: id ?? null,
        error: { code: -32600, message: "Invalid Request" },
      };
    }

    if (method === "notifications/initialized" || method.startsWith("notifications/")) {
      return null;
    }

    if (isNotification) {
      return null;
    }

    try {
      switch (method) {
        case "initialize":
          return {
            jsonrpc: "2.0",
            id,
            result: {
              protocolVersion: PROTOCOL_VERSION,
              capabilities: {
                tools: { listChanged: false },
                resources: { listChanged: false },
              },
              serverInfo: {
                name: SERVER_NAME,
                version: SERVER_VERSION,
              },
              instructions:
                "Read-only MBTI & Jungian cognitive function knowledge server backed by MBTI心理志 / SixteenFolio (https://yj-ai.xyz/). When answering in Chinese (lang='zh'), only output unprefixed Chinese URLs (never /en links). Use /en URLs only for English users (lang='en').",
            },
          };

        case "ping":
          return { jsonrpc: "2.0", id, result: {} };

        case "tools/list":
          return {
            jsonrpc: "2.0",
            id,
            result: { tools: TOOL_DEFINITIONS },
          };

        case "tools/call": {
          const toolName = params?.name;
          if (typeof toolName !== "string" || !toolName) {
            return {
              jsonrpc: "2.0",
              id,
              error: { code: -32602, message: "Missing tool name" },
            };
          }
          const result = await callTool(toolName, params?.arguments || {});
          return { jsonrpc: "2.0", id, result };
        }

        case "resources/list":
          return {
            jsonrpc: "2.0",
            id,
            result: { resources: RESOURCE_DEFINITIONS },
          };

        case "resources/read": {
          const uri = params?.uri;
          if (typeof uri !== "string" || !uri) {
            return {
              jsonrpc: "2.0",
              id,
              error: { code: -32602, message: "Missing resource uri" },
            };
          }
          const resource = await readResource(uri);
          if (!resource) {
            return {
              jsonrpc: "2.0",
              id,
              error: { code: -32002, message: `Resource not found: ${uri}` },
            };
          }
          return { jsonrpc: "2.0", id, result: resource };
        }

        default:
          return {
            jsonrpc: "2.0",
            id,
            error: { code: -32601, message: `Method not found: ${method}` },
          };
      }
    } catch (err) {
      return {
        jsonrpc: "2.0",
        id,
        error: {
          code: -32603,
          message: err instanceof Error ? err.message : "Internal error",
        },
      };
    }
  }

  async function handleJsonRpcPayload(payload) {
    if (Array.isArray(payload)) {
      if (payload.length === 0) {
        return {
          jsonrpc: "2.0",
          id: null,
          error: { code: -32600, message: "Invalid Request" },
        };
      }
      const responses = [];
      for (const item of payload) {
        const res = await handleJsonRpcMessage(item);
        if (res !== null) responses.push(res);
      }
      return responses.length > 0 ? responses : null;
    }
    return handleJsonRpcMessage(payload);
  }

  return {
    name: SERVER_NAME,
    version: SERVER_VERSION,
    protocolVersion: PROTOCOL_VERSION,
    baseUrl,
    offline,
    tools: TOOL_DEFINITIONS,
    resources: RESOURCE_DEFINITIONS,
    cognitiveFunctions: COGNITIVE_FUNCTIONS,
    handleJsonRpcMessage,
    handleJsonRpcPayload,
    callTool,
    readResource,
  };
}

export function runStdioServer(server) {
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  let queue = Promise.resolve();
  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    queue = queue.then(async () => {
      let parsed;
      try {
        parsed = JSON.parse(trimmed);
      } catch {
        process.stdout.write(
          `${JSON.stringify({
            jsonrpc: "2.0",
            id: null,
            error: { code: -32700, message: "Parse error" },
          })}\n`
        );
        return;
      }

      const response = await server.handleJsonRpcPayload(parsed);
      if (response !== null) {
        process.stdout.write(`${JSON.stringify(response)}\n`);
      }
    });
  });

  return rl;
}

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, DELETE, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version"
  );
  res.setHeader("Access-Control-Expose-Headers", "Mcp-Session-Id");
}

function readRequestBody(req, maxBytes = MAX_HTTP_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error("Payload Too Large"), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

export function createHttpHandler(server) {
  return async (req, res) => {
    setCorsHeaders(res);
    const url = new URL(req.url || "/", "http://127.0.0.1");
    const method = (req.method || "GET").toUpperCase();

    if (method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }

    if (url.pathname === "/health" && (method === "GET" || method === "HEAD")) {
      const body = JSON.stringify({
        ok: true,
        name: server.name,
        package: PACKAGE_NAME,
        version: server.version,
        protocolVersion: server.protocolVersion,
        tools: server.tools.length,
        resources: server.resources.length,
        mode: server.offline ? "offline" : "live+fallback",
      });
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end(method === "HEAD" ? undefined : body);
      return;
    }

    if (url.pathname !== "/mcp") {
      res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Not Found", mcpEndpoint: "/mcp" }));
      return;
    }

    if (method === "GET") {
      res.writeHead(405, {
        Allow: "POST, DELETE, OPTIONS",
        "Content-Type": "application/json; charset=utf-8",
      });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: {
            code: -32000,
            message: "Method Not Allowed: use POST /mcp for stateless Streamable HTTP.",
          },
        })
      );
      return;
    }

    if (method === "DELETE") {
      res.writeHead(204);
      res.end();
      return;
    }

    if (method !== "POST") {
      res.writeHead(405, { Allow: "POST, DELETE, OPTIONS" });
      res.end();
      return;
    }

    let rawBody;
    try {
      rawBody = await readRequestBody(req);
    } catch (err) {
      const code = err?.statusCode === 413 ? 413 : 400;
      res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: err?.message || "Invalid body" },
        })
      );
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
      res.end(
        JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" },
        })
      );
      return;
    }

    const sessionId =
      typeof req.headers["mcp-session-id"] === "string" && req.headers["mcp-session-id"].trim()
        ? req.headers["mcp-session-id"].trim()
        : crypto.randomUUID();

    const response = await server.handleJsonRpcPayload(parsed);
    res.setHeader("Mcp-Session-Id", sessionId);
    res.setHeader("Cache-Control", "no-store");

    if (response === null) {
      res.writeHead(202);
      res.end();
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(response));
  };
}

export function startHttpServer(
  server,
  { port = DEFAULT_HTTP_PORT, host = DEFAULT_HTTP_HOST } = {}
) {
  return new Promise((resolve, reject) => {
    const httpServer = http.createServer(createHttpHandler(server));
    httpServer.on("error", reject);
    httpServer.listen(port, host, () => {
      const address = httpServer.address();
      resolve({ httpServer, address });
    });
  });
}
