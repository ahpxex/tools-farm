export function minify(input: string): string {
  return input
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>~+])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

export function getStats(
  original: string,
  minified: string
): { original: number; minified: number; savings: number } {
  const originalSize = new TextEncoder().encode(original).length;
  const minifiedSize = new TextEncoder().encode(minified).length;
  const savings =
    originalSize > 0
      ? Math.round(((originalSize - minifiedSize) / originalSize) * 100)
      : 0;
  return { original: originalSize, minified: minifiedSize, savings };
}
