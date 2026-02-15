import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "URL Encode/Decode",
  slug: "url-encode",
  description:
    "Encode special characters for safe use in URLs or decode percent-encoded strings back to readable text.",
  category: "Encoding/Decoding",
  keywords: ["url", "encode", "decode", "percent", "uri", "encodeURIComponent"],
};

export const component = Component;
