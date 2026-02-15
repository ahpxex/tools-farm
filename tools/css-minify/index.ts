import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "CSS Minifier",
  slug: "css-minify",
  description: "Minify CSS and see the size reduction.",
  category: "Data Formatting",
  keywords: ["css", "minify", "compress", "optimize", "size"],
};

export const component = Component;
