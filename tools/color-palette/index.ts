import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Color Palette Generator",
  slug: "color-palette",
  description: "Generate random color palettes with hex values and swatches.",
  category: "Generators",
  keywords: ["color", "palette", "hex", "random", "swatch", "design"],
};

export const component = Component;
