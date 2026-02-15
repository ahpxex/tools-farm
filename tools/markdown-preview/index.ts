import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Markdown Preview",
  slug: "markdown-preview",
  description: "Live preview of Markdown rendered as HTML.",
  category: "Data Formatting",
  keywords: ["markdown", "preview", "html", "render", "live"],
};

export const component = Component;
