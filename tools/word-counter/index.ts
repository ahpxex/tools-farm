import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Word Counter",
  slug: "word-counter",
  description:
    "Count words, characters, sentences, paragraphs, and estimate reading time",
  category: "Text/String",
  keywords: ["word", "count", "character", "sentence", "reading", "time"],
};

export const component = Component;
