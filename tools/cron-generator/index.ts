import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Cron Expression Generator",
  slug: "cron-generator",
  description: "Build and describe cron expressions with a visual editor.",
  category: "Generators",
  keywords: ["cron", "schedule", "crontab", "job", "timer", "expression"],
};

export const component = Component;
