import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "IP Lookup",
  slug: "ip-lookup",
  description:
    "Parse and analyze IP addresses. Detects IPv4/IPv6, shows binary representation, and checks if private, loopback, or multicast.",
  category: "Validators/Analyzers",
  keywords: ["ip", "address", "ipv4", "ipv6", "network", "binary", "private", "loopback"],
};

export const component = Component;
