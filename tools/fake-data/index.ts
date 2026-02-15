import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "Fake Data Generator",
  slug: "fake-data",
  description: "Generate fake names, emails, addresses, and more using Faker.",
  category: "Generators",
  keywords: ["fake", "mock", "data", "faker", "name", "email", "address"],
};

export const component = Component;
