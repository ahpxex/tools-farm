import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Random Number Generator",
  slug: "random-number",
  description: "Generate random numbers within a specified range.",
  category: "Generators",
  keywords: ["random", "number", "range", "integer", "generator"],
};

export const component = Component;
