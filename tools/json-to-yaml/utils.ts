import { stringify } from "yaml";

export function convert(input: string): string {
  const data = JSON.parse(input);
  return stringify(data);
}
