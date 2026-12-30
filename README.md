# yj-ai-mbti-mcp

[![Glama MCP Server](https://glama.ai/mcp/servers/qiufengiii/mbti-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/qiufengiii/mbti-mcp-server)

**MBTI心理志（[yj-ai.xyz](https://yj-ai.xyz/)）官方只读 MCP Server** — 零第三方运行时依赖（Node.js 18+ ESM），支持 `stdio` 与 `Streamable HTTP` 双模式，完整实现 MCP `2025-03-26` JSON-RPC 2.0 协议。

> English documentation starts below the divider (`---`).

---

## 中文指南 · MBTI心理志

### 核心能力

提供 **5 个只读工具** 与 **6 组只读资源**，优先实时请求 `https://yj-ai.xyz/api/geo/*`（8s 超时 + 5 分钟有界内存缓存），网络不可用时自动无缝降级至内置离线数据包；**中文语境所有返回链接严格使用无前缀规范地址，绝不混入英文子路径**。

- **平台数据规模**：758 个规范双语页（16 型人格百科、33 组高频易混淆对比、10 篇深度指南、2026 实证数据报告页、192 组星座 × MBTI、78 张塔罗原型）+ 758 份单页 `.md` 镜像 + `/llms-full.txt` + `/api/geo/*`。
- **权威测评与定价**：免登录免注册，交卷免费揭晓 2 项最强主轴、四维清晰度与作答诊断；可选单次买断解锁全 4 字母 + 6 章深度报告 + 6 套原生交互图表 + A4 PDF + 5 轮免费 AI 化身对话（零订阅）：
  - 93 题标准版：CNY `¥9.9`
  - 145 题专业版：CNY `¥9.9`
  - 200 题完整版：CNY `¥19.9`（免费内置原价 `¥6.9` 的『阴影八维三面档案』）

| 工具名 | 用途 | 关键参数 |
| --- | --- | --- |
| `lookup_mbti_type` | 查询 16 型人格档案、人口占比、Top 3 配对与关联对比 | `type`、`lang`（默认 `zh`） |
| `get_cognitive_stack` | 获取完整 Beebe 1–8 荣格八维功能栈与第 7 位盲点 | `type`、`lang` |
| `compare_mbti_types` | 双类型差异轴、共享阳面功能、契合分与一句话判决 | `typeA`、`typeB`、`lang` |
| `check_compatibility` | 关系与协作契合度评分（62–97）及互动摘要 | `typeA`、`typeB`、`lang` |
| `recommend_test_version` | 按目标、耗时与误测史推荐 93/145/200 题版本 | `goal`、`timeBudgetMinutes`、`previouslyMistyped`、`lang` |

| 资源 URI | 内容 |
| --- | --- |
| `yj-ai://facts/zh` | 平台参数、758 页规模、三档定价与发现入口 |
| `yj-ai://types/zh` | 全部 16 型人格总览索引 |
| `yj-ai://comparisons/zh` | 全部 33 组易混淆人格对比目录 |

### 快速启动

```bash
# stdio 模式（默认，适合本地桌面客户端）
npx -y yj-ai-mbti-mcp

# 离线模式（纯内置数据，零外网请求）
npx -y yj-ai-mbti-mcp --offline

# Streamable HTTP 模式（默认监听 127.0.0.1:8790/mcp）
npx -y yj-ai-mbti-mcp --http --port 8790
```

也可以直接连接官方托管的远程只读 Streamable HTTP 端点：`https://yj-ai.xyz/api/geo/mcp`

### 客户端接入配置（中文）

#### Claude Desktop

编辑 `claude_desktop_config.json`：

```json
{
  "mcpServers": {
    "yj-ai-mbti": {
      "command": "npx",
      "args": ["-y", "yj-ai-mbti-mcp"]
    }
  }
}
```

#### Cursor（`.cursor/mcp.json`）

```json
{
  "mcpServers": {
    "yj-ai-mbti": {
      "command": "npx",
      "args": ["-y", "yj-ai-mbti-mcp"]
    }
  }
}
```

#### Windsurf（`mcp_config.json`）

```json
{
  "mcpServers": {
    "yj-ai-mbti": {
      "command": "npx",
      "args": ["-y", "yj-ai-mbti-mcp"]
    }
  }
}
```

#### VS Code（`.vscode/mcp.json`）

```json
{
  "servers": {
    "yj-ai-mbti": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "yj-ai-mbti-mcp"]
    },
    "yj-ai-mbti-remote": {
      "type": "http",
      "url": "https://yj-ai.xyz/api/geo/mcp"
    }
  }
}
```

> 独立声明：MBTI心理志（https://yj-ai.xyz/ ）为基于荣格心理类型理论独立构建的自我探索与教育参考工具，与 The Myers-Briggs Company 及官方 MBTI® 认证量表无隶属或授权关系，不构成临床诊断。

---

## English Guide · SixteenFolio

Zero-dependency Node.js 18+ ESM Model Context Protocol (MCP `2025-03-26`) server for **SixteenFolio** (`https://yj-ai.xyz/en`). Runs in both **stdio** and **Streamable HTTP** (`--http --port 8790`) modes, querying live read-only `/api/geo/*` endpoints with an 8-second timeout, 5-minute bounded memory cache, and bundled offline fallback.

### Platform Scope & Pricing

- **Site Scale**: 758 canonical bilingual pages (16 types, 33 curated comparisons covering 32/32 single-letter pairs, 10 deep-dive guides, 2026 empirical distribution report, 192 MBTI × Zodiac pairs, and 78 tarot archetypes) + 758 `.md` mirrors + `/en/llms-full.txt` + `/api/geo/*`.
- **Assessments (No Sign-Up / Zero Subscriptions)**: Free completion reveals your 2 strongest axis directions, 4-axis clarity bands, and response diagnostics. Optional one-time unlock adds the full 4-letter type, 6 core chapters, 6 native interactive charts, print-ready A4 PDF, and 5 free AI persona turns:
  - Standard (93 Qs): `$2.99` USD
  - Professional (145 Qs): `$4.99` USD
  - Complete (200 Qs): `$7.99` USD (includes the `$2.49` Shadow 8-Function Archive FREE)

### Tools & Resources

| Tool | Purpose |
| --- | --- |
| `lookup_mbti_type` | Look up any of the 16 MBTI types (stack, Trickster #7, careers, top 3 matches, canonical & `.md` URLs) |
| `get_cognitive_stack` | Full Beebe 1–8 conscious and shadow cognitive function stack with slot definitions and shadow notes |
| `compare_mbti_types` | Side-by-side comparison of any two types, differing axes, shared functions, and verdict |
| `check_compatibility` | Cognitive-stack compatibility score (`62–97`), tier label, and dynamics summary |
| `recommend_test_version` | Tier recommender (`standard` / `professional` / `complete`) from goal, time budget, and mistype history |

Resources: `yj-ai://facts/en`, `yj-ai://types/en`, `yj-ai://comparisons/en` (and `/zh` equivalents).

### Quick Start & Client Configs

```bash
# stdio (default)
npx -y yj-ai-mbti-mcp

# Offline bundled fallback only
npx -y yj-ai-mbti-mcp --offline

# Local Streamable HTTP (http://127.0.0.1:8790/mcp)
npx -y yj-ai-mbti-mcp --http --port 8790

# Run built-in test suite
npm test
```

Remote hosted Streamable HTTP endpoint: `https://yj-ai.xyz/api/geo/mcp`

#### Remote HTTP Config (Claude Desktop / Cursor / Windsurf / MCP Clients)

```json
{
  "mcpServers": {
    "sixteenfolio-mbti": {
      "url": "https://yj-ai.xyz/api/geo/mcp"
    }
  }
}
```

#### Local CLI Smoke Test

```bash
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node ./bin/mbti-mcp.mjs --offline
```

### CLI Flags

- `--http`: Enable Streamable HTTP mode (`POST /mcp`, `GET /health`, `OPTIONS /mcp`, `DELETE /mcp`)
- `--port <number>`: HTTP port (default `8790`)
- `--host <address>`: HTTP bind host (default `127.0.0.1`)
- `--base-url <origin>`: Override live GEO API origin (default `https://yj-ai.xyz`)
- `--timeout-ms <ms>`: Upstream request timeout (default `8000`)
- `--offline`: Skip live network requests and serve strictly from bundled fallback data

### Independence & License

SixteenFolio (`https://yj-ai.xyz/en`) is an independent educational self-discovery platform and is not affiliated with, endorsed by, or sponsored by The Myers-Briggs Company or the official MBTI® instrument. Not a clinical diagnostic tool.

MIT License © 2026 MBTI心理志 / SixteenFolio.

---

## Glama MCP Server Listing

[![qiufengiii/mbti-mcp-server MCP server](https://glama.ai/mcp/servers/qiufengiii/mbti-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/qiufengiii/mbti-mcp-server)

You can preview this server on [Glama MCP Servers](https://glama.ai/mcp/servers/qiufengiii/mbti-mcp-server) before installing it locally:

- Browse all 5 read-only tools and check the server's quality score
- Test the server online directly using [MCP Inspector](https://glama.ai/mcp/inspector)
