export interface ImageKitToolDef {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
  };
}

export interface ImageKitConfig {
  privateKey: string;
  urlEndpoint?: string;
}

export const IMAGEKIT_TOOLS: ImageKitToolDef[] = [
  {
    name: "imagekit_upload_media",
    description:
      "Upload an image, video, or PDF to ImageKit and return a permanent public URL ready for Repliz scheduling (medias[].url).",
    inputSchema: {
      type: "object",
      properties: {
        file: {
          type: "string",
          description:
            "Publicly reachable URL (https://...), data URI (data:image/png;base64,...), or base64-encoded file string.",
        },
        fileName: {
          type: "string",
          description: "Target file name with extension, e.g. promo-post.png or reel.mp4.",
        },
        folder: {
          type: "string",
          description: "Optional ImageKit folder path, e.g. /repliz.",
        },
        tags: {
          type: "array",
          items: { type: "string" },
          description: "Optional tags for organizing the uploaded media.",
        },
        useUniqueFileName: {
          type: "boolean",
          description: "Whether ImageKit should append a unique suffix to avoid overwriting. Default true.",
        },
      },
      required: ["file", "fileName"],
    },
  },
  {
    name: "imagekit_list_files",
    description:
      "List uploaded media files in ImageKit so their public URLs can be reused in Repliz scheduled posts.",
    inputSchema: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "Filter by folder path, e.g. /repliz.",
        },
        searchQuery: {
          type: "string",
          description: "ImageKit search query, e.g. name = 'promo.png'.",
        },
        fileType: {
          type: "string",
          enum: ["all", "image", "non-image"],
          description: "Filter by file type: all, image, or non-image.",
        },
        limit: {
          type: "number",
          description: "Maximum number of files to return (1-1000, default 20).",
        },
        skip: {
          type: "number",
          description: "Number of files to skip for pagination (default 0).",
        },
      },
    },
  },
  {
    name: "imagekit_delete_file",
    description: "Delete a file from ImageKit by its fileId.",
    inputSchema: {
      type: "object",
      properties: {
        fileId: {
          type: "string",
          description: "The ImageKit fileId to delete.",
        },
      },
      required: ["fileId"],
    },
  },
];

function applyCustomEndpoint(item: unknown, urlEndpoint?: string): unknown {
  if (!urlEndpoint || !item || typeof item !== "object") return item;
  const record = item as Record<string, unknown>;
  if (typeof record.filePath !== "string") return item;
  const base = urlEndpoint.replace(/\/+$/, "");
  const path = record.filePath.startsWith("/") ? record.filePath : `/${record.filePath}`;
  return {
    ...record,
    url: `${base}${path}`,
    ...(typeof record.url === "string" ? { defaultUrl: record.url } : {}),
  };
}

export async function callImageKitTool(
  name: string,
  args: Record<string, unknown>,
  config: ImageKitConfig,
): Promise<{ ok: boolean; status: number; data: unknown }> {
  const authHeader = `Basic ${btoa(`${config.privateKey}:`)}`;

  if (name === "imagekit_upload_media") {
    const file = args.file;
    const fileName = args.fileName;
    if (typeof file !== "string" || !file || typeof fileName !== "string" || !fileName) {
      return {
        ok: false,
        status: 400,
        data: { error: "Both 'file' and 'fileName' are required." },
      };
    }

    const form = new FormData();
    form.append("file", file);
    form.append("fileName", fileName);
    if (typeof args.folder === "string" && args.folder.trim()) {
      form.append("folder", args.folder.trim());
    }
    if (Array.isArray(args.tags) && args.tags.length > 0) {
      form.append("tags", args.tags.map(String).join(","));
    }
    if (typeof args.useUniqueFileName === "boolean") {
      form.append("useUniqueFileName", String(args.useUniqueFileName));
    }

    const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: { Authorization: authHeader },
      body: form,
    });
    const rawData = await res.json().catch(() => res.statusText);
    const data = res.ok ? applyCustomEndpoint(rawData, config.urlEndpoint) : rawData;
    return { ok: res.ok, status: res.status, data };
  }

  if (name === "imagekit_list_files") {
    const url = new URL("https://api.imagekit.io/v1/files");
    if (typeof args.path === "string" && args.path) url.searchParams.set("path", args.path);
    if (typeof args.searchQuery === "string" && args.searchQuery) {
      url.searchParams.set("searchQuery", args.searchQuery);
    }
    if (typeof args.fileType === "string" && args.fileType) {
      url.searchParams.set("fileType", args.fileType);
    }
    url.searchParams.set("limit", String(typeof args.limit === "number" ? args.limit : 20));
    if (typeof args.skip === "number") url.searchParams.set("skip", String(args.skip));

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: { Authorization: authHeader, Accept: "application/json" },
    });
    const rawData = await res.json().catch(() => res.statusText);
    const data =
      res.ok && Array.isArray(rawData)
        ? rawData.map((item) => applyCustomEndpoint(item, config.urlEndpoint))
        : rawData;
    return { ok: res.ok, status: res.status, data };
  }

  if (name === "imagekit_delete_file") {
    const fileId = args.fileId;
    if (typeof fileId !== "string" || !fileId) {
      return { ok: false, status: 400, data: { error: "'fileId' is required." } };
    }
    const res = await fetch(
      `https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`,
      {
        method: "DELETE",
        headers: { Authorization: authHeader },
      },
    );
    const data = res.status === 204 ? { deleted: true, fileId } : await res.json().catch(() => res.statusText);
    return { ok: res.ok, status: res.status, data };
  }

  return { ok: false, status: 400, data: { error: `Unknown ImageKit tool: ${name}` } };
}
