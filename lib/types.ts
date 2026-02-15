export const CATEGORIES = [
  "Encoding/Decoding",
  "Text/String",
  "Data Formatting",
  "Generators",
  "Converters",
  "Validators/Analyzers",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface ToolMeta {
  name: string;
  slug: string;
  description: string;
  category: Category;
  keywords: string[];
}
