import { parse } from "yaml";

export function convert(input: string): string {
  const data = parse(input);
  return JSON.stringify(data, null, 2);
}
