import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "JWT Decoder",
  slug: "jwt-decoder",
  description:
    "Decode a JSON Web Token to inspect its header and payload without verifying the signature.",
  category: "Encoding/Decoding",
  keywords: ["jwt", "json", "web", "token", "decode", "header", "payload", "claims"],
};

export const component = Component;
