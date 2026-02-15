export function toBytes(input: string): string {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(input);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join(" ");
}

export function fromBytes(hex: string): string {
  const cleaned = hex.replace(/[^0-9a-fA-F\s]/g, "").trim();
  if (!cleaned) return "";
  const bytes = cleaned.split(/\s+/).map((h) => parseInt(h, 16));
  if (bytes.some((b) => isNaN(b))) return "[invalid hex]";
  const decoder = new TextDecoder("utf-8", { fatal: true });
  try {
    return decoder.decode(new Uint8Array(bytes));
  } catch {
    return "[invalid UTF-8 sequence]";
  }
}
