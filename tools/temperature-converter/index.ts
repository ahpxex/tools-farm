import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Temperature Converter",
  slug: "temperature-converter",
  description: "Convert between Celsius, Fahrenheit, and Kelvin.",
  category: "Converters",
  keywords: ["temperature", "celsius", "fahrenheit", "kelvin", "converter"],
};

export const component = Component;
