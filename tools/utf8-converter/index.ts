import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "UTF-8 Byte Converter",
  slug: "utf8-converter",
  description: "Show UTF-8 byte representation of text as hex values",
  category: "Text/String",
  keywords: ["utf8", "bytes", "hex", "encoding", "unicode"],
};

export const component = Component;
