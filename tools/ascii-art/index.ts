import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "ASCII Art Generator",
  slug: "ascii-art",
  description: "Convert text to ASCII art using block letters",
  category: "Text/String",
  keywords: ["ascii", "art", "text", "block", "letters", "banner"],
};

export const component = Component;
