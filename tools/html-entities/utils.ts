const ENCODE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const DECODE_PATTERN = /&(?:amp|lt|gt|quot|#39|#x[\da-fA-F]+|#\d+);/g;

const DECODE_MAP: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

export function encode(input: string): string {
  return input.replace(/[&<>"']/g, (ch) => ENCODE_MAP[ch] ?? ch);
}

export function decode(input: string): string {
  return input.replace(DECODE_PATTERN, (entity) => {
    if (entity in DECODE_MAP) return DECODE_MAP[entity];

    // Numeric character references: &#123; or &#xAB;
    if (entity.startsWith("&#x")) {
      const code = parseInt(entity.slice(3, -1), 16);
      return String.fromCodePoint(code);
    }
    if (entity.startsWith("&#")) {
      const code = parseInt(entity.slice(2, -1), 10);
      return String.fromCodePoint(code);
    }

    return entity;
  });
}
