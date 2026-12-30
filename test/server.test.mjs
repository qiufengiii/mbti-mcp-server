import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  PROTOCOL_VERSION,
  createMcpServer,
  startHttpServer,
} from "../src/server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN_PATH = path.resolve(__dirname, "../bin/mbti-mcp.mjs");

function assertNoEnLeakInZh(payload, label) {
  const serialized = typeof payload === "string" ? payload : JSON.stringify(payload);
  assert.doesNotMatch(
    serialized,
    /https?:\/\/[^"\s]+\/en(?:\/|"|\s|$)/i,
    `Chinese output for ${label} must not contain any /en URL`
  );
  assert.doesNotMatch(
    serialized,
    /"\/en(?:\/|")/,
    `Chinese output for ${label} must not contain any /en path`
  );
}

class StdioMcpClient {
  constructor(args = ["--offline"]) {
    this.proc = spawn(process.execPath, [BIN_PATH, ...args], {
      stdio: ["pipe", "pipe", "pipe"],
    });
    this.buffer = "";
    this.stderr = "";
    this.pending = new Map();
    this.nextId = 1;

    this.proc.stdout.setEncoding("utf8");
    this.proc.stderr.setEncoding("utf8");
    this.proc.stderr.on("data", (chunk) => {
      this.stderr += chunk;
    });
    this.proc.stdout.on("data", (chunk) => {
      this.buffer += chunk;
      let idx;
      while ((idx = this.buffer.indexOf("\n")) !== -1) {
        const line = this.buffer.slice(0, idx).trim();
        this.buffer = this.buffer.slice(idx + 1);
        if (!line) continue;
        const msg = JSON.parse(line);
        const waiter = this.pending.get(msg.id);
        if (waiter) {
          this.pending.delete(msg.id);
          waiter.resolve(msg);
        }
      }
    });
  }

  request(method, params) {
    const id = this.nextId++;
    const payload = { jsonrpc: "2.0", id, method };
    if (params !== undefined) payload.params = params;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Timeout waiting for ${method} (stderr: ${this.stderr})`));
      }, 5000);
      this.pending.set(id, {
        resolve: (msg) => {
          clearTimeout(timer);
          resolve(msg);
        },
      });
      this.proc.stdin.write(`${JSON.stringify(payload)}\n`);
    });
  }

  notify(method, params) {
    const payload = { jsonrpc: "2.0", method };
    if (params !== undefined) payload.params = params;
    this.proc.stdin.write(`${JSON.stringify(payload)}\n`);
  }

  sendRaw(line) {
    this.proc.stdin.write(`${line}\n`);
  }

  close() {
    this.proc.stdin.end();
    return new Promise((resolve) => {
      this.proc.once("exit", resolve);
      setTimeout(() => {
        if (!this.proc.killed) this.proc.kill("SIGTERM");
        resolve();
      }, 1500).unref();
    });
  }
}

describe("yj-ai-mbti-mcp stdio protocol (offline)", () => {
  let client;

  before(() => {
    client = new StdioMcpClient(["--offline"]);
  });

  after(async () => {
    await client.close();
  });

  it("handles initialize, notifications/initialized, and ping", async () => {
    const initRes = await client.request("initialize", {
      protocolVersion: PROTOCOL_VERSION,
      capabilities: {},
      clientInfo: { name: "test-client", version: "1.0.0" },
    });
    assert.equal(initRes.jsonrpc, "2.0");
    assert.equal(initRes.result.protocolVersion, PROTOCOL_VERSION);
    assert.equal(initRes.result.serverInfo.name, "yj-ai-mbti-mcp");
    assert.ok(initRes.result.capabilities.tools);
    assert.ok(initRes.result.capabilities.resources);

    client.notify("notifications/initialized");
    const pingRes = await client.request("ping");
    assert.deepEqual(pingRes.result, {});
  });

  it("lists exactly the 5 required read-only tools", async () => {
    const res = await client.request("tools/list");
    const names = res.result.tools.map((t) => t.name);
    assert.deepEqual(names, [
      "lookup_mbti_type",
      "get_cognitive_stack",
      "compare_mbti_types",
      "check_compatibility",
      "recommend_test_version",
    ]);
    for (const tool of res.result.tools) {
      assert.equal(tool.annotations.readOnlyHint, true);
      assert.equal(tool.inputSchema.type, "object");
    }
  });

  it("calls all 5 tools in zh (zero /en leak) and en with canonical & markdown URLs", async () => {
    // 1. lookup_mbti_type
    const lookupZh = await client.request("tools/call", {
      name: "lookup_mbti_type",
      arguments: { type: "intj", lang: "zh" },
    });
    assert.equal(lookupZh.result.isError, false);
    const lookupZhData = JSON.parse(lookupZh.result.content[0].text);
    assert.equal(lookupZhData.type, "INTJ");
    assert.equal(lookupZhData.canonicalUrl, "https://yj-ai.xyz/personality-types/INTJ");
    assert.equal(lookupZhData.markdownUrl, "https://yj-ai.xyz/personality-types/INTJ.md");
    assert.deepEqual(lookupZhData.consciousStack, ["Ni", "Te", "Fi", "Se"]);
    assert.equal(lookupZhData.tricksterBlindspot.code, "Fe");
    assertNoEnLeakInZh(lookupZhData, "lookup_mbti_type(zh)");

    const lookupEn = await client.request("tools/call", {
      name: "lookup_mbti_type",
      arguments: { type: "INFJ", lang: "en" },
    });
    assert.equal(lookupEn.result.isError, false);
    const lookupEnData = JSON.parse(lookupEn.result.content[0].text);
    assert.equal(lookupEnData.canonicalUrl, "https://yj-ai.xyz/en/personality-types/INFJ");
    assert.equal(lookupEnData.markdownUrl, "https://yj-ai.xyz/en/personality-types/INFJ.md");

    // 2. get_cognitive_stack
    const stackZh = await client.request("tools/call", {
      name: "get_cognitive_stack",
      arguments: { type: "INTP", lang: "zh" },
    });
    assert.equal(stackZh.result.isError, false);
    const stackZhData = JSON.parse(stackZh.result.content[0].text);
    assert.equal(stackZhData.beebeStack.length, 8);
    assert.equal(stackZhData.beebeStack[6].code, "Se");
    assert.equal(stackZhData.canonicalUrl, "https://yj-ai.xyz/cognitive-functions/INTP");
    assert.equal(stackZhData.markdownUrl, "https://yj-ai.xyz/cognitive-functions/INTP.md");
    assertNoEnLeakInZh(stackZhData, "get_cognitive_stack(zh)");

    const stackEn = await client.request("tools/call", {
      name: "get_cognitive_stack",
      arguments: { type: "ENFP", lang: "en" },
    });
    const stackEnData = JSON.parse(stackEn.result.content[0].text);
    assert.equal(stackEnData.beebeStack.length, 8);
    assert.equal(stackEnData.canonicalUrl, "https://yj-ai.xyz/en/cognitive-functions/ENFP");

    // 3. compare_mbti_types (curated reversed + non-curated)
    const cmpZh = await client.request("tools/call", {
      name: "compare_mbti_types",
      arguments: { typeA: "INTP", typeB: "INTJ", lang: "zh" },
    });
    assert.equal(cmpZh.result.isError, false);
    const cmpZhData = JSON.parse(cmpZh.result.content[0].text);
    assert.equal(cmpZhData.canonicalSlug, "INTJ-vs-INTP");
    assert.equal(cmpZhData.isCurated, true);
    assert.equal(cmpZhData.sharedConsciousFunctions.length, 0);
    assert.equal(cmpZhData.canonicalUrl, "https://yj-ai.xyz/compare/INTJ-vs-INTP");
    assert.equal(cmpZhData.markdownUrl, "https://yj-ai.xyz/compare/INTJ-vs-INTP.md");
    assertNoEnLeakInZh(cmpZhData, "compare_mbti_types(zh)");

    const cmpEn = await client.request("tools/call", {
      name: "compare_mbti_types",
      arguments: { typeA: "INTJ", typeB: "ESFP", lang: "en" },
    });
    const cmpEnData = JSON.parse(cmpEn.result.content[0].text);
    assert.equal(cmpEnData.isCurated, false);
    assert.equal(cmpEnData.canonicalUrl, "https://yj-ai.xyz/en/compare");
    assert.equal(cmpEnData.markdownUrl, "https://yj-ai.xyz/en/compare.md");

    // 4. check_compatibility
    const compatZh = await client.request("tools/call", {
      name: "check_compatibility",
      arguments: { typeA: "INTJ", typeB: "ENFP", lang: "zh" },
    });
    assert.equal(compatZh.result.isError, false);
    const compatZhData = JSON.parse(compatZh.result.content[0].text);
    assert.ok(compatZhData.score >= 62 && compatZhData.score <= 97);
    assert.equal(compatZhData.canonicalUrl, "https://yj-ai.xyz/compatibility/INTJ");
    assert.equal(compatZhData.markdownUrl, "https://yj-ai.xyz/compatibility/INTJ.md");
    assertNoEnLeakInZh(compatZhData, "check_compatibility(zh)");

    const compatEn = await client.request("tools/call", {
      name: "check_compatibility",
      arguments: { typeA: "INFJ", typeB: "ENTP", lang: "en" },
    });
    const compatEnData = JSON.parse(compatEn.result.content[0].text);
    assert.ok(compatEnData.score >= 62 && compatEnData.score <= 97);
    assert.equal(compatEnData.canonicalUrl, "https://yj-ai.xyz/en/compatibility/INFJ");

    // 5. recommend_test_version
    const recZh = await client.request("tools/call", {
      name: "recommend_test_version",
      arguments: { goal: "mistype_recheck", previouslyMistyped: true, lang: "zh" },
    });
    assert.equal(recZh.result.isError, false);
    const recZhData = JSON.parse(recZh.result.content[0].text);
    assert.equal(recZhData.recommended.id, "complete");
    assert.equal(recZhData.recommended.questionCount, 200);
    assert.equal(recZhData.recommended.price, 19.9);
    assert.equal(recZhData.recommended.includesShadowArchiveFree, true);
    assert.equal(recZhData.allVersions[0].price, 9.9);
    assert.equal(recZhData.canonicalUrl, "https://yj-ai.xyz/test/complete");
    assert.equal(recZhData.markdownUrl, "https://yj-ai.xyz/test/complete.md");
    assertNoEnLeakInZh(recZhData, "recommend_test_version(zh)");

    const recEn = await client.request("tools/call", {
      name: "recommend_test_version",
      arguments: { goal: "quick_baseline", timeBudgetMinutes: 10, lang: "en" },
    });
    const recEnData = JSON.parse(recEn.result.content[0].text);
    assert.equal(recEnData.recommended.id, "standard");
    assert.equal(recEnData.recommended.price, 2.99);
    assert.equal(recEnData.canonicalUrl, "https://yj-ai.xyz/en/test/standard");
    assert.equal(recEnData.markdownUrl, "https://yj-ai.xyz/en/test/standard.md");
  });

  it("returns structured tool error on invalid MBTI code", async () => {
    const bad = await client.request("tools/call", {
      name: "lookup_mbti_type",
      arguments: { type: "XXXX", lang: "zh" },
    });
    assert.equal(bad.result.isError, true);
  });

  it("supports resources/list, resources/read, and unknown resource error", async () => {
    const listRes = await client.request("resources/list");
    assert.equal(listRes.result.resources.length, 6);

    const factsZh = await client.request("resources/read", {
      uri: "yj-ai://facts/zh",
    });
    const factsData = JSON.parse(factsZh.result.contents[0].text);
    assert.equal(factsData.stats.bilingualUrls, 758);
    assert.equal(factsData.deliverables.reportChapters, 6);
    assert.equal(factsData.deliverables.nativeCharts, 6);
    assert.equal(factsData.deliverables.freeAiTurns, 5);
    assertNoEnLeakInZh(factsData, "resources/read(yj-ai://facts/zh)");

    const typesEn = await client.request("resources/read", {
      uri: "yj-ai://types/en",
    });
    const typesData = JSON.parse(typesEn.result.contents[0].text);
    assert.equal(typesData.total, 16);
    assert.equal(typesData.types[0].canonicalUrl, "https://yj-ai.xyz/en/personality-types/INTJ");

    const compsZh = await client.request("resources/read", {
      uri: "yj-ai://comparisons/zh",
    });
    const compsData = JSON.parse(compsZh.result.contents[0].text);
    assert.equal(compsData.total, 33);
    assertNoEnLeakInZh(compsData, "resources/read(yj-ai://comparisons/zh)");

    const missing = await client.request("resources/read", {
      uri: "yj-ai://unknown/zh",
    });
    assert.equal(missing.error.code, -32002);
  });

  it("returns -32601 on unknown JSON-RPC method", async () => {
    const res = await client.request("tools/nonexistent");
    assert.equal(res.error.code, -32601);
  });
});

describe("yj-ai-mbti-mcp live fetch caching, fallback, and Streamable HTTP", () => {
  let httpHandle;
  let baseHttpUrl;

  before(async () => {
    const server = createMcpServer({ offline: true });
    httpHandle = await startHttpServer(server, { port: 0, host: "127.0.0.1" });
    baseHttpUrl = `http://127.0.0.1:${httpHandle.address.port}`;
  });

  after(async () => {
    await new Promise((resolve) => httpHandle.httpServer.close(resolve));
  });

  it("serves Streamable HTTP /health, POST /mcp, notification 202, GET 405, OPTIONS 204", async () => {
    const health = await fetch(`${baseHttpUrl}/health`);
    assert.equal(health.status, 200);
    const healthJson = await health.json();
    assert.equal(healthJson.ok, true);
    assert.equal(healthJson.tools, 5);

    const opt = await fetch(`${baseHttpUrl}/mcp`, { method: "OPTIONS" });
    assert.equal(opt.status, 204);

    const getRes = await fetch(`${baseHttpUrl}/mcp`);
    assert.equal(getRes.status, 405);

    const notif = await fetch(`${baseHttpUrl}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    });
    assert.equal(notif.status, 202);

    const call = await fetch(`${baseHttpUrl}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: "recommend_test_version", arguments: { goal: "shadow_archive", lang: "zh" } },
      }),
    });
    assert.equal(call.status, 200);
    assert.ok(call.headers.get("mcp-session-id"));
    const callJson = await call.json();
    const data = JSON.parse(callJson.result.content[0].text);
    assert.equal(data.recommended.id, "complete");
    assertNoEnLeakInZh(data, "http recommend_test_version(zh)");

    const badJson = await fetch(`${baseHttpUrl}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad",
    });
    assert.equal(badJson.status, 400);
    const badData = await badJson.json();
    assert.equal(badData.error.code, -32700);
  });

  it("uses live API with cache and strips /en alternateUrl from zh responses", async () => {
    let calls = 0;
    const mockFetch = async (url) => {
      calls += 1;
      assert.match(url, /\/api\/geo\/type\/INTJ\?lang=zh$/);
      return {
        ok: true,
        status: 200,
        async json() {
          return {
            type: "INTJ",
            name: "建筑师型人格（实时）",
            nickname: "策略家",
            temperament: "NT",
            temperamentName: "分析家",
            percentage: "2.1%",
            description: "live test",
            traits: [],
            careers: [],
            famous: [],
            beebeStack: [
              { code: "Ni" }, { code: "Te" }, { code: "Fi" }, { code: "Se" },
              { code: "Ne" }, { code: "Ti" }, { code: "Fe" }, { code: "Si" },
            ],
            tricksterBlindspot: { code: "Fe", name: "外倾情感", note: "" },
            compatibilityRanking: [{ type: "ENFP", score: 95, tierLabel: "黄金配对" }],
            relatedComparisons: [{ slug: "INTJ-vs-INTP", diffAxes: ["J/P"], highlight: "差异", url: "https://yj-ai.xyz/compare/INTJ-vs-INTP" }],
            url: "https://yj-ai.xyz/personality-types/INTJ",
            markdownUrl: "https://yj-ai.xyz/personality-types/INTJ.md",
            alternateUrl: "https://yj-ai.xyz/en/personality-types/INTJ",
          };
        },
      };
    };

    const server = createMcpServer({ fetchImpl: mockFetch, cacheTtlMs: 60000 });
    const first = await server.callTool("lookup_mbti_type", { type: "INTJ", lang: "zh" });
    const second = await server.callTool("lookup_mbti_type", { type: "INTJ", lang: "zh" });
    assert.equal(calls, 1, "second call should hit in-memory TTL cache");
    const firstData = JSON.parse(first.content[0].text);
    const secondData = JSON.parse(second.content[0].text);
    assert.equal(firstData.source, "live_api");
    assert.equal(firstData.cached, false);
    assert.equal(secondData.cached, true);
    assertNoEnLeakInZh(firstData, "live lookup_mbti_type(zh)");
  });

  it("falls back seamlessly when upstream fetch fails", async () => {
    const failingServer = createMcpServer({
      fetchImpl: async () => {
        throw new Error("network down");
      },
    });
    const res = await failingServer.callTool("lookup_mbti_type", {
      type: "INTJ",
      lang: "zh",
    });
    assert.equal(res.isError, false);
    const data = JSON.parse(res.content[0].text);
    assert.equal(data.source, "offline_fallback");
    assert.equal(data.type, "INTJ");
    assertNoEnLeakInZh(data, "fallback lookup_mbti_type(zh)");
  });
});
