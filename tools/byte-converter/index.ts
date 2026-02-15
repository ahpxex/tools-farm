import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Byte Converter",
  slug: "byte-converter",
  description: "Convert between bytes, KB, MB, GB, and TB.",
  category: "Converters",
  keywords: ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte", "converter", "size"],
};

export const component = Component;
