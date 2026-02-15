import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Markdown to HTML",
  slug: "markdown-to-html",
  description: "Convert Markdown text to HTML markup.",
  category: "Converters",
  keywords: ["markdown", "html", "converter", "markup", "md"],
};

export const component = Component;
