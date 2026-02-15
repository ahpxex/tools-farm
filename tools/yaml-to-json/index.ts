import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "YAML to JSON",
  slug: "yaml-to-json",
  description: "Convert YAML documents to JSON format.",
  category: "Data Formatting",
  keywords: ["yaml", "json", "convert", "transform", "data"],
};

export const component = Component;
