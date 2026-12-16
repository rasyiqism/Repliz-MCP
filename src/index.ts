import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { REPLIZ_TOOLS, type ReplizToolDef } from "./generated/tools.js";
import { IMAGEKIT_TOOLS, callImageKitTool } from "./imagekit-tools.js";
import { callReplizApi } from "./repliz-client.js";

const TOOL_MAP = new Map<string, ReplizToolDef>(
  REPLIZ_TOOLS.map((tool) => [tool.name, tool]),
);
const IMAGEKIT_TOOL_NAMES = new Set(IMAGEKIT_TOOLS.map((t) => t.name));

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Accept",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};

function withCors(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(CORS_HEADERS)) {
    if (!headers.has(k)) {
      headers.set(k, v);
    }
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function jsonResponse(data: unknown, status = 200): Response {
  return withCors(
    new Response(JSON.stringify(data), {
      status,
      headers: { "Content-Type": "application/json" },
    }),
  );
}

/**
 * Constant-time token comparison using SHA-256 digests to avoid timing leaks
 * and unequal-length bypasses.
 */
async function verifySecretToken(provided: string, expected: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(provided)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  const viewA = new Uint8Array(a);
  const viewB = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < viewA.length; i++) {
    diff |= viewA[i] ^ viewB[i];
  }
  return diff === 0;
}

async function isAuthorized(request: Request, env: Env): Promise<boolean> {
  const expectedToken = env.MCP_AUTH_TOKEN?.trim();
  if (!expectedToken) return true;

  const authHeader = request.headers.get("Authorization") ?? "";
  if (authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice("Bearer ".length).trim();
    if (await verifySecretToken(token, expectedToken)) {
      return true;
    }
  }

  const url = new URL(request.url);
  const queryToken = url.searchParams.get("token");
  if (queryToken && (await verifySecretToken(queryToken, expectedToken))) {
    return true;
  }

  return false;
}

function createMcpServer(env: Env): Server {
  const hasImageKit = Boolean(env.IMAGEKIT_PRIVATE_KEY?.trim());
  const server = new Server(
    {
      name: "repliz-public-mcp",
      version: "1.0.0",
    },
    {
      capabilities: {
        tools: {},
      },
      ...(hasImageKit
        ? {
            instructions:
              "For media hosting (images, MP4 videos, reels, stories, PDFs) without Repliz Storage add-on, always use imagekit_list_files or imagekit_upload_media first to obtain a public URL, then pass that url into repliz_create_schedule or repliz_update_schedule (medias[].url). Avoid repliz_*_storage_* tools unless the user explicitly asks for Repliz Storage.",
          }
        : {}),
    },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => {
    const tools = REPLIZ_TOOLS.map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema,
    }));
    if (env.IMAGEKIT_PRIVATE_KEY?.trim()) {
      for (const ikTool of IMAGEKIT_TOOLS) {
        tools.push(ikTool);
      }
    }
    return { tools };
  });

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: rawArgs } = request.params;
    const args = (rawArgs && typeof rawArgs === "object"
      ? rawArgs
      : {}) as Record<string, unknown>;

    if (IMAGEKIT_TOOL_NAMES.has(name)) {
      const privateKey = env.IMAGEKIT_PRIVATE_KEY?.trim();
      if (!privateKey) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: "ImageKit not configured: IMAGEKIT_PRIVATE_KEY secret is required.",
            },
          ],
        };
      }
      const ikResult = await callImageKitTool(name, args, {
        privateKey,
        urlEndpoint: env.IMAGEKIT_URL_ENDPOINT?.trim(),
      });
      const text =
        typeof ikResult.data === "string"
          ? ikResult.data
          : JSON.stringify(ikResult.data, null, 2);
      if (!ikResult.ok) {
        return {
          isError: true,
          content: [{ type: "text", text: `ImageKit API error (${ikResult.status}):\n${text}` }],
        };
      }
      return { content: [{ type: "text", text }] };
    }

    const tool = TOOL_MAP.get(name);
    if (!tool) {
      return {
        isError: true,
        content: [{ type: "text", text: `Unknown tool: ${name}` }],
      };
    }

    const accessKey = env.REPLIZ_ACCESS_KEY?.trim();
    const secretKey = env.REPLIZ_SECRET_KEY?.trim();
    if (!accessKey || !secretKey) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: "Server misconfigured: REPLIZ_ACCESS_KEY and REPLIZ_SECRET_KEY secrets are required.",
          },
        ],
      };
    }

    const result = await callReplizApi(tool, args, {
      baseUrl: env.REPLIZ_BASE_URL || "https://api.repliz.com",
      accessKey,
      secretKey,
    });

    const text =
      typeof result.data === "string"
        ? result.data
        : JSON.stringify(result.data, null, 2);

    if (!result.ok) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Repliz API error (${result.status}):\n${text}`,
          },
        ],
      };
    }

    return {
      content: [{ type: "text", text }],
    };
  });

  return server;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);

    if (url.pathname === "/health" || (url.pathname === "/" && request.method === "GET")) {
      return jsonResponse({
        status: "ok",
        server: "repliz-public-mcp",
        version: "1.0.0",
        toolsCount: REPLIZ_TOOLS.length,
        mcpEndpoint: "/mcp",
      });
    }

    if (url.pathname !== "/mcp" && url.pathname !== "/") {
      return jsonResponse({ error: "Not Found" }, 404);
    }

    if (url.pathname === "/mcp" && request.method === "GET") {
      return withCors(
        new Response(
          JSON.stringify({
            jsonrpc: "2.0",
            error: {
              code: -32000,
              message: "Method Not Allowed: this server is stateless; send requests with POST.",
            },
            id: null,
          }),
          {
            status: 405,
            headers: {
              "Content-Type": "application/json",
              Allow: "POST",
            },
          },
        ),
      );
    }

    if (!(await isAuthorized(request, env))) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    // Normalize Accept header so clients sending only application/json or */*
    // do not get 406 from WebStandardStreamableHTTPServerTransport.
    const headers = new Headers(request.headers);
    const accept = headers.get("Accept") ?? "";
    if (!accept.includes("application/json") || !accept.includes("text/event-stream")) {
      headers.set("Accept", "application/json, text/event-stream");
    }
    const normalizedRequest = new Request(request, { headers });

    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });

    const server = createMcpServer(env);
    await server.connect(transport);

    const response = await transport.handleRequest(normalizedRequest);
    return withCors(response);
  },
} satisfies ExportedHandler<Env>;
