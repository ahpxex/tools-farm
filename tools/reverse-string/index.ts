import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Reverse String",
  slug: "reverse-string",
  description:
    "Reverse a string by characters, words, or lines",
  category: "Text/String",
  keywords: ["reverse", "string", "flip", "mirror", "backwards"],
};

export const component = Component;
