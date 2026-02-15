import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "CSV to JSON",
  slug: "csv-to-json",
  description: "Convert CSV data to JSON array format.",
  category: "Data Formatting",
  keywords: ["csv", "json", "convert", "table", "data"],
};

export const component = Component;
