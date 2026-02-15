import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "JSON Schema Validator",
  slug: "json-schema-validator",
  description:
    "Validate JSON data against a JSON Schema. Checks type matching, required fields, and property types.",
  category: "Validators/Analyzers",
  keywords: ["json", "schema", "validate", "type", "required", "structure"],
};

export const component = Component;
