import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Image to Base64",
  slug: "image-to-base64",
  description: "Convert an image file to a base64 data URL with preview.",
  category: "Converters",
  keywords: ["image", "base64", "data-url", "converter", "file", "encode"],
};

export const component = Component;
