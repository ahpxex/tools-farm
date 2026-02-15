import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Password Generator",
  slug: "password-generator",
  description: "Generate secure random passwords with configurable options.",
  category: "Generators",
  keywords: ["password", "random", "secure", "generator", "strong"],
};

export const component = Component;
