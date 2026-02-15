import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Regex Tester",
  slug: "regex-tester",
  description: "Test regular expressions against input text with match highlighting.",
  category: "Generators",
  keywords: ["regex", "regular expression", "pattern", "match", "test"],
};

export const component = Component;
