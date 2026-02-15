import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "ROT13 Cipher",
  slug: "rot13",
  description:
    "Apply ROT13 substitution cipher to encode or decode text. Each letter is shifted 13 positions in the alphabet.",
  category: "Text/String",
  keywords: ["rot13", "cipher", "encode", "decode", "substitution", "caesar"],
};

export const component = Component;
