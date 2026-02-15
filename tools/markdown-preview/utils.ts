import { marked } from "marked";

export function render(input: string): string {
  return marked.parse(input) as string;
}
