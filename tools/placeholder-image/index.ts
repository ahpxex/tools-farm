import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Placeholder Image Generator",
  slug: "placeholder-image",
  description: "Generate placeholder images as SVG data URLs.",
  category: "Generators",
  keywords: ["placeholder", "image", "svg", "dummy", "mockup"],
};

export const component = Component;
