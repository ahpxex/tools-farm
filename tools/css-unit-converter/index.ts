import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "CSS Unit Converter",
  slug: "css-unit-converter",
  description: "Convert between px, rem, em, pt, and % with configurable base size.",
  category: "Converters",
  keywords: ["css", "px", "rem", "em", "pt", "percent", "unit", "converter"],
};

export const component = Component;
