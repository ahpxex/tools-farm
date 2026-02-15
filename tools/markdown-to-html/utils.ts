import { marked } from "marked";

export function convert(input: string): string {
  return marked.parse(input) as string;
}
