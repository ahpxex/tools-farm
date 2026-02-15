export function escape(input: string): string {
  return Array.from(input)
    .map((char) => {
      const code = char.codePointAt(0)!;
      if (code > 0xffff) {
        return `\\u{${code.toString(16).toUpperCase()}}`;
      }
      return `\\u${code.toString(16).toUpperCase().padStart(4, "0")}`;
    })
    .join("");
}

export function unescape(input: string): string {
  // Handle both \uXXXX and \u{XXXXX} formats
  return input.replace(
    /\\u\{([0-9a-fA-F]+)\}|\\u([0-9a-fA-F]{4})/g,
    (_, braced, quad) => {
      const code = parseInt(braced ?? quad, 16);
      return String.fromCodePoint(code);
    }
  );
}
