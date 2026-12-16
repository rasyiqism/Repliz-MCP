#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const OPENAPI_URL = "https://api.repliz.com/public-json";
const SKIP_PATHS = new Set(["/public/oauth/token", "/public/oauth/revoke"]);
const HTTP_METHODS = ["get", "post", "put", "patch", "delete"];

async function loadSpec() {
  const localArg = process.argv.indexOf("--input");
  if (localArg !== -1 && process.argv[localArg + 1]) {
    return JSON.parse(fs.readFileSync(process.argv[localArg + 1], "utf8"));
  }
  const res = await fetch(OPENAPI_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch OpenAPI spec: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

function mergeSchemas(schemas) {
  const merged = {};
  const props = {};
  const req = new Set();
  for (const s of schemas) {
    if (!s || typeof s !== "object") continue;
    if (s.type && !merged.type) merged.type = s.type;
    if (s.description && !merged.description) merged.description = s.description;
    if (s.enum && !merged.enum) merged.enum = s.enum;
    if (s.items && !merged.items) merged.items = s.items;
    if (s.properties) {
      Object.assign(props, s.properties);
    }
    if (Array.isArray(s.required)) {
      for (const r of s.required) req.add(r);
    }
  }
  if (Object.keys(props).length > 0) {
    merged.type = merged.type || "object";
    merged.properties = props;
  }
  if (req.size > 0) {
    merged.required = [...req];
  }
  return merged;
}

function derefSchema(schema, components, seen = new Set()) {
  if (!schema || typeof schema !== "object") return { type: "string" };

  if (schema.$ref) {
    const refName = schema.$ref.replace(/^#\/components\/schemas\//, "");
    if (seen.has(refName)) {
      return { type: "object", description: `Reference to ${refName}` };
    }
    const target = components?.schemas?.[refName];
    if (!target) return { type: "object" };
    const nextSeen = new Set(seen);
    nextSeen.add(refName);
    const resolved = derefSchema(target, components, nextSeen);
    const { $ref: _, nullable: _n, example: _e, examples: _es, ...rest } = schema;
    return derefSchema({ ...resolved, ...rest }, components, nextSeen);
  }

  if (Array.isArray(schema.allOf)) {
    const resolvedParts = schema.allOf.map((part) => derefSchema(part, components, seen));
    const { allOf: _, ...rest } = schema;
    const merged = mergeSchemas([...resolvedParts, rest]);
    return derefSchema(merged, components, seen);
  }

  if (Array.isArray(schema.oneOf) || Array.isArray(schema.anyOf)) {
    const variants = (schema.oneOf || schema.anyOf).map((v) =>
      derefSchema(v, components, seen),
    );
    const nonNull = variants.filter((v) => v && v.type !== "null");
    const first = nonNull[0] || { type: "string" };
    if (schema.description && !first.description) {
      first.description = schema.description;
    }
    return first;
  }

  const out = {};
  for (const [k, v] of Object.entries(schema)) {
    if (
      k === "nullable" ||
      k === "example" ||
      k === "examples" ||
      k === "additionalProperties"
    ) {
      continue;
    }
    if (k === "properties" && v && typeof v === "object") {
      const props = {};
      for (const [pk, pv] of Object.entries(v)) {
        props[pk] = derefSchema(pv, components, seen);
      }
      out.properties = props;
    } else if (k === "items") {
      out.items = derefSchema(v, components, seen);
    } else if (k === "type" && Array.isArray(v)) {
      out.type = v.find((t) => t !== "null") || "string";
    } else if (k === "description" && typeof v === "string") {
      const clean = v.replace(/\s+/g, " ").trim();
      out.description = clean.length > 180 ? `${clean.slice(0, 177)}...` : clean;
    } else {
      out[k] = v;
    }
  }

  if (!out.type) {
    if (out.properties) out.type = "object";
    else if (out.items) out.type = "array";
    else if (out.enum) out.type = "string";
    else out.type = "string";
  }

  if (out.type === "array" && !out.items) {
    out.items = { type: "string" };
  }

  return out;
}

function toToolName(method, rawPath) {
  const cleanPath = rawPath
    .replace(/^\/public\//, "")
    .replace(/\{([^}]+)\}/g, "by_$1")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();

  const methodPrefix =
    method === "get"
      ? "get"
      : method === "post"
        ? "create"
        : method === "put"
          ? "update"
          : method === "patch"
            ? "patch"
            : "delete";

  let name = `repliz_${methodPrefix}_${cleanPath}`;
  if (name.length > 64) {
    name = name.slice(0, 64).replace(/_+$/, "");
  }
  return name;
}

function buildDescription(op, method, rawPath) {
  const summary = (op.summary || "").trim();
  const rawDesc = (op.description || "").replace(/\s+/g, " ").trim();
  const shortDesc = rawDesc.length > 180 ? `${rawDesc.slice(0, 177)}...` : rawDesc;
  const parts = [];
  if (summary) parts.push(summary);
  parts.push(`(${method.toUpperCase()} ${rawPath})`);
  if (shortDesc) parts.push(shortDesc);
  return parts.join(" — ");
}

async function main() {
  const spec = await loadSpec();
  const components = spec.components || {};
  const tools = [];
  const usedNames = new Set();

  for (const [rawPath, pathItem] of Object.entries(spec.paths || {})) {
    if (SKIP_PATHS.has(rawPath)) continue;

    for (const method of HTTP_METHODS) {
      const op = pathItem[method];
      if (!op) continue;

      let toolName = toToolName(method, rawPath);
      if (usedNames.has(toolName)) {
        let idx = 2;
        while (usedNames.has(`${toolName}_${idx}`)) idx++;
        toolName = `${toolName}_${idx}`;
      }
      usedNames.add(toolName);

      const properties = {};
      const required = [];
      const pathParams = [];
      const queryParams = [];
      const bodyParams = [];
      let hasBody = false;

      const allParams = [...(pathItem.parameters || []), ...(op.parameters || [])];
      for (const p of allParams) {
        if (p.in !== "path" && p.in !== "query") continue;
        const schema = derefSchema(p.schema || { type: "string" }, components);
        if (p.description && !schema.description) {
          const clean = p.description.replace(/\s+/g, " ").trim();
          schema.description = clean.length > 180 ? `${clean.slice(0, 177)}...` : clean;
        }
        properties[p.name] = schema;
        if (p.required && !required.includes(p.name)) {
          required.push(p.name);
        }
        if (p.in === "path") pathParams.push(p.name);
        if (p.in === "query") queryParams.push(p.name);
      }

      const jsonBody = op.requestBody?.content?.["application/json"]?.schema;
      if (jsonBody) {
        hasBody = true;
        const resolvedBody = derefSchema(jsonBody, components);
        if (resolvedBody?.properties) {
          for (const [propName, propSchema] of Object.entries(resolvedBody.properties)) {
            if (properties[propName]) {
              const bodyKey = `body_${propName}`;
              properties[bodyKey] = propSchema;
              bodyParams.push([bodyKey, propName]);
              if (resolvedBody.required?.includes(propName)) required.push(bodyKey);
            } else {
              properties[propName] = propSchema;
              bodyParams.push([propName, propName]);
              if (resolvedBody.required?.includes(propName) && !required.includes(propName)) {
                required.push(propName);
              }
            }
          }
        } else {
          properties.body = resolvedBody || { type: "object" };
          bodyParams.push(["body", "__raw__"]);
          if (op.requestBody?.required) required.push("body");
        }
      }

      const inputSchema = {
        type: "object",
        properties,
        ...(required.length > 0 ? { required } : {}),
      };

      tools.push({
        name: toolName,
        description: buildDescription(op, method, rawPath),
        method: method.toUpperCase(),
        path: rawPath,
        pathParams,
        queryParams,
        bodyParams,
        hasBody,
        inputSchema,
      });
    }
  }

  const outDir = path.resolve("src/generated");
  fs.mkdirSync(outDir, { recursive: true });

  const content = `// Auto-generated from ${OPENAPI_URL} — do not edit manually.
// Run: bun run generate

export interface ReplizToolDef {
  name: string;
  description: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  pathParams: string[];
  queryParams: string[];
  bodyParams: Array<[string, string]>;
  hasBody: boolean;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
  };
}

export const REPLIZ_TOOLS: ReplizToolDef[] = ${JSON.stringify(tools, null, 2)};
`;

  const outFile = path.join(outDir, "tools.ts");
  fs.writeFileSync(outFile, content, "utf8");
  console.log(`Generated ${tools.length} tools -> ${outFile} (${(Buffer.byteLength(content) / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
