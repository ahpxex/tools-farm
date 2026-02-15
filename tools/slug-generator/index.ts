import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Slug Generator",
  slug: "slug-generator",
  description: "Generate URL-friendly slugs from text with configurable separator",
  category: "Text/String",
  keywords: ["slug", "url", "permalink", "seo", "friendly"],
};

export const component = Component;
