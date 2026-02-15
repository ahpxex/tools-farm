import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Email Validator",
  slug: "email-validator",
  description:
    "Validate email addresses with detailed format checks. Detects common issues like missing @, double dots, and invalid domains.",
  category: "Validators/Analyzers",
  keywords: ["email", "validate", "address", "format", "check", "domain"],
};

export const component = Component;
