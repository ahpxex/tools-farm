import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "JSON to CSV",
  slug: "json-to-csv",
  description: "Convert a JSON array of objects to CSV format.",
  category: "Data Formatting",
  keywords: ["json", "csv", "convert", "table", "export"],
};

export const component = Component;
