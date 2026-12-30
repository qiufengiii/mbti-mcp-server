#!/usr/bin/env node
import {
  PACKAGE_NAME,
  SERVER_VERSION,
  DEFAULT_HTTP_HOST,
  DEFAULT_HTTP_PORT,
  DEFAULT_TIMEOUT_MS,
  createMcpServer,
  runStdioServer,
  startHttpServer,
} from "../src/server.mjs";
import { DEFAULT_SITE_URL } from "../src/fallback-data.mjs";

function parseArgs(argv) {
  const args = {
    http: false,
    port: DEFAULT_HTTP_PORT,
    host: DEFAULT_HTTP_HOST,
    baseUrl: DEFAULT_SITE_URL,
    timeoutMs: DEFAULT_TIMEOUT_MS,
    offline: false,
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--http") {
      args.http = true;
    } else if (token === "--offline") {
      args.offline = true;
    } else if (token === "--help" || token === "-h") {
      args.help = true;
    } else if (token === "--version" || token === "-v") {
      args.version = true;
    } else if (token === "--port" && argv[i + 1]) {
      const parsed = Number(argv[i + 1]);
      if (!Number.isInteger(parsed) || parsed < 0 || parsed > 65535) {
        throw new Error(`Invalid --port value: ${argv[i + 1]}`);
      }
      args.port = parsed;
      i += 1;
    } else if (token.startsWith("--port=")) {
      const parsed = Number(token.slice("--port=".length));
      if (!Number.isInteger(parsed) || parsed < 0 || parsed > 65535) {
        throw new Error(`Invalid --port value: ${token}`);
      }
      args.port = parsed;
    } else if (token === "--host" && argv[i + 1]) {
      args.host = argv[i + 1];
      i += 1;
    } else if (token.startsWith("--host=")) {
      args.host = token.slice("--host=".length);
    } else if (token === "--base-url" && argv[i + 1]) {
      args.baseUrl = argv[i + 1];
      i += 1;
    } else if (token.startsWith("--base-url=")) {
      args.baseUrl = token.slice("--base-url=".length);
    } else if (token === "--timeout-ms" && argv[i + 1]) {
      const parsed = Number(argv[i + 1]);
      if (!Number.isFinite(parsed) || parsed <= 0) {
        throw new Error(`Invalid --timeout-ms value: ${argv[i + 1]}`);
      }
      args.timeoutMs = parsed;
      i += 1;
    } else if (token.startsWith("--timeout-ms=")) {
      const parsed = Number(token.slice("--timeout-ms=".length));
      if (!Number.isFinite(parsed) || parsed <= 0) {
        throw new Error(`Invalid --timeout-ms value: ${token}`);
      }
      args.timeoutMs = parsed;
    } else {
      throw new Error(`Unknown argument: ${token}`);
    }
  }

  return args;
}

function printHelp() {
  process.stderr.write(`${PACKAGE_NAME} v${SERVER_VERSION}
Read-only MCP server for MBTI心理志 / SixteenFolio (https://yj-ai.xyz/)

Usage:
  yj-ai-mbti-mcp [options]

Options:
  --http                Run in Streamable HTTP mode (POST /mcp, GET /health)
  --port <number>       HTTP port (default: ${DEFAULT_HTTP_PORT})
  --host <address>      HTTP bind host (default: ${DEFAULT_HTTP_HOST})
  --base-url <origin>   Live GEO API base URL (default: ${DEFAULT_SITE_URL})
  --timeout-ms <ms>     Upstream request timeout in ms (default: ${DEFAULT_TIMEOUT_MS})
  --offline             Disable network calls and serve bundled fallback dataset only
  -v, --version         Print version and exit
  -h, --help            Print help and exit
`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }
  if (args.version) {
    process.stdout.write(`${SERVER_VERSION}\n`);
    return;
  }

  const server = createMcpServer({
    baseUrl: args.baseUrl,
    timeoutMs: args.timeoutMs,
    offline: args.offline,
  });

  if (args.http) {
    const { httpServer, address } = await startHttpServer(server, {
      port: args.port,
      host: args.host,
    });
    const boundPort = typeof address === "object" && address ? address.port : args.port;
    const boundHost = typeof address === "object" && address ? address.address : args.host;
    process.stderr.write(
      `[${PACKAGE_NAME}] Streamable HTTP listening on http://${boundHost}:${boundPort}/mcp\n`
    );

    const shutdown = () => {
      httpServer.close(() => process.exit(0));
    };
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
    return;
  }

  runStdioServer(server);
}

main().catch((err) => {
  process.stderr.write(`[${PACKAGE_NAME}] Error: ${err?.message || err}\n`);
  process.exit(1);
});
