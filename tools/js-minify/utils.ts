import { js_beautify } from "js-beautify";

export function beautify(input: string): string {
  return js_beautify(input, { indent_size: 2 });
}

export function minify(input: string): string {
  return input
    .replace(/\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}();,=+\-*/<>!&|?:])\s*/g, "$1")
    .trim();
}
