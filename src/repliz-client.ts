import type { ReplizToolDef } from "./generated/tools.js";

export interface ReplizConfig {
  baseUrl: string;
  accessKey: string;
  secretKey: string;
}

export interface ReplizCallResult {
  ok: boolean;
  status: number;
  data: unknown;
}

/**
 * Executes a Repliz Public API tool call using HTTP Basic authentication.
 */
export async function callReplizApi(
  tool: ReplizToolDef,
  args: Record<string, unknown>,
  config: ReplizConfig,
): Promise<ReplizCallResult> {
  let resolvedPath = tool.path;

  for (const paramName of tool.pathParams) {
    const value = args[paramName];
    if (value === undefined || value === null || value === "") {
      return {
        ok: false,
        status: 400,
        data: { error: `Missing required path parameter: ${paramName}` },
      };
    }
    resolvedPath = resolvedPath.replace(
      `{${paramName}}`,
      encodeURIComponent(String(value)),
    );
  }

  const base = config.baseUrl.replace(/\/+$/, "");
  const url = new URL(`${base}${resolvedPath}`);

  for (const queryName of tool.queryParams) {
    const value = args[queryName];
    if (value === undefined || value === null) continue;

    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined && item !== null) {
          url.searchParams.append(queryName, String(item));
        }
      }
    } else {
      url.searchParams.set(queryName, String(value));
    }
  }

  let bodyString: string | undefined;
  if (tool.hasBody) {
    if (tool.bodyParams.length === 1 && tool.bodyParams[0][1] === "__raw__") {
      const rawBody = args[tool.bodyParams[0][0]];
      if (rawBody !== undefined) {
        bodyString = JSON.stringify(rawBody);
      }
    } else {
      const bodyObj: Record<string, unknown> = {};
      for (const [argKey, targetKey] of tool.bodyParams) {
        if (args[argKey] !== undefined) {
          bodyObj[targetKey] = args[argKey];
        }
      }
      bodyString = JSON.stringify(bodyObj);
    }
  }

  const credentials = btoa(`${config.accessKey}:${config.secretKey}`);
  const headers: Record<string, string> = {
    Authorization: `Basic ${credentials}`,
    Accept: "application/json",
  };
  if (bodyString !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(url.toString(), {
    method: tool.method,
    headers,
    ...(bodyString !== undefined ? { body: bodyString } : {}),
  });

  const contentType = response.headers.get("content-type") ?? "";
  let parsed: unknown;
  if (contentType.includes("application/json")) {
    parsed = await response.json();
  } else {
    const text = await response.text();
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
  }

  return {
    ok: response.ok,
    status: response.status,
    data: parsed,
  };
}
