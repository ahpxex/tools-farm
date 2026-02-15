import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Unix Timestamp Converter",
  slug: "unix-timestamp",
  description: "Convert between Unix timestamps and human-readable dates.",
  category: "Converters",
  keywords: ["unix", "timestamp", "date", "epoch", "time", "converter"],
};

export const component = Component;
