import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Unicode Escape/Unescape",
  slug: "unicode-escape",
  description:
    "Convert text to Unicode escape sequences (\\uXXXX) or convert escape sequences back to readable characters.",
  category: "Encoding/Decoding",
  keywords: ["unicode", "escape", "unescape", "\\u", "codepoint", "hex"],
};

export const component = Component;
