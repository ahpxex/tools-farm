import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Morse Code",
  slug: "morse-code",
  description:
    "Encode text to International Morse Code or decode Morse Code back to text.",
  category: "Text/String",
  keywords: ["morse", "code", "encode", "decode", "telegraph", "signal"],
};

export const component = Component;
