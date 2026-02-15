import type { ToolMeta } from "@/lib/types";
import Component from "./component";

export const meta: ToolMeta = {
  name: "QR Code Generator",
  slug: "qr-code",
  description: "Generate QR codes from text or URLs.",
  category: "Generators",
  keywords: ["qr", "qrcode", "barcode", "scan", "url", "link"],
};

export const component = Component;
