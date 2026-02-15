import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "HTML to Markdown",
  slug: "html-to-markdown",
  description: "Convert HTML markup to Markdown text.",
  category: "Converters",
  keywords: ["html", "markdown", "converter", "markup", "md"],
};

export const component = Component;
