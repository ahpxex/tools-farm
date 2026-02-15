import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Hash Generator",
  slug: "hash-generator",
  description: "Generate SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text input.",
  category: "Generators",
  keywords: ["hash", "sha", "sha256", "sha512", "digest", "checksum"],
};

export const component = Component;
