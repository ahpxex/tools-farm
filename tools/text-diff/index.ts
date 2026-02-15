import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Text Diff",
  slug: "text-diff",
  description: "Compare two texts and highlight the differences",
  category: "Text/String",
  keywords: ["diff", "compare", "text", "difference", "changes"],
};

export const component = Component;
