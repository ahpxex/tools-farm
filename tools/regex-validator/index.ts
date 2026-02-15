import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Regex Validator",
  slug: "regex-validator",
  description:
    "Validate regular expression patterns and test them against sample strings with configurable flags.",
  category: "Validators/Analyzers",
  keywords: ["regex", "regexp", "pattern", "validate", "test", "match"],
};

export const component = Component;
