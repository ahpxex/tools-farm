import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Color Converter",
  slug: "color-converter",
  description: "Convert between hex, RGB, and HSL color formats with live preview.",
  category: "Converters",
  keywords: ["color", "hex", "rgb", "hsl", "converter", "css"],
};

export const component = Component;
