export function format(input: string, indent: number = 2): string {
  return JSON.stringify(JSON.parse(input), null, indent);
}

export function minify(input: string): string {
  return JSON.stringify(JSON.parse(input));
}
