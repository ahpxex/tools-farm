import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "String Case Converter",
  slug: "string-case",
  description:
    "Convert between camelCase, snake_case, kebab-case, PascalCase, CONSTANT_CASE, and Title Case",
  category: "Text/String",
  keywords: ["case", "camel", "snake", "kebab", "pascal", "constant", "title"],
};

export const component = Component;
