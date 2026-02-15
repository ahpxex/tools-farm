import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "URL Parser",
  slug: "url-parser",
  description:
    "Parse URLs into their components: protocol, host, port, pathname, search params, and hash.",
  category: "Validators/Analyzers",
  keywords: ["url", "parse", "query", "params", "protocol", "host", "path"],
};

export const component = Component;
