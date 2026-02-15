import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "XML Formatter",
  slug: "xml-formatter",
  description: "Format and indent XML documents for readability.",
  category: "Data Formatting",
  keywords: ["xml", "format", "indent", "pretty print", "markup"],
};

export const component = Component;
