import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "JSON Formatter",
  slug: "json-formatter",
  description: "Format and minify JSON data with pretty printing.",
  category: "Data Formatting",
  keywords: ["json", "format", "pretty print", "minify", "beautify"],
};

export const component = Component;
