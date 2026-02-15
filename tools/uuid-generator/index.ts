import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "UUID Generator",
  slug: "uuid-generator",
  description: "Generate random UUIDs (v4) with one click.",
  category: "Generators",
  keywords: ["uuid", "guid", "unique", "identifier", "random"],
};

export const component = Component;
