import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "SQL Formatter",
  slug: "sql-formatter",
  description: "Format SQL queries for improved readability.",
  category: "Data Formatting",
  keywords: ["sql", "format", "query", "database", "pretty print"],
};

export const component = Component;
