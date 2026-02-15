import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "JSON to TypeScript",
  slug: "json-to-typescript",
  description: "Convert JSON objects to TypeScript interface definitions.",
  category: "Converters",
  keywords: ["json", "typescript", "interface", "type", "converter", "codegen"],
};

export const component = Component;
