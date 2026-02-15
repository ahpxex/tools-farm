import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Number Base Converter",
  slug: "number-base",
  description: "Convert numbers between binary, octal, decimal, and hexadecimal.",
  category: "Converters",
  keywords: ["number", "base", "binary", "octal", "decimal", "hex", "converter"],
};

export const component = Component;
