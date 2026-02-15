import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Base64 Encode/Decode",
  slug: "base64",
  description:
    "Encode text to Base64 or decode Base64 back to plain text. Supports full Unicode.",
  category: "Encoding/Decoding",
  keywords: ["base64", "encode", "decode", "binary", "ascii"],
};

export const component = Component;
