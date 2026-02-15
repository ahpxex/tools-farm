import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Lorem Ipsum Generator",
  slug: "lorem-ipsum",
  description: "Generate lorem ipsum placeholder text by paragraph count",
  category: "Text/String",
  keywords: ["lorem", "ipsum", "placeholder", "text", "dummy"],
};

export const component = Component;
