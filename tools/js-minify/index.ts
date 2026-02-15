import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "JavaScript Minifier",
  slug: "js-minify",
  description: "Beautify or minify JavaScript code.",
  category: "Data Formatting",
  keywords: ["javascript", "js", "minify", "beautify", "format"],
};

export const component = Component;
