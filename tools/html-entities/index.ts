import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "HTML Entity Encode/Decode",
  slug: "html-entities",
  description:
    "Convert special characters to HTML entities or decode HTML entities back to their original characters.",
  category: "Encoding/Decoding",
  keywords: ["html", "entities", "encode", "decode", "escape", "amp", "lt", "gt"],
};

export const component = Component;
