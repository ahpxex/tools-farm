import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "JSON to YAML",
  slug: "json-to-yaml",
  description: "Convert JSON data to YAML format.",
  category: "Data Formatting",
  keywords: ["json", "yaml", "convert", "transform", "data"],
};

export const component = Component;
