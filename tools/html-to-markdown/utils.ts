import TurndownService from "turndown";

export function convert(input: string): string {
  const turndown = new TurndownService();
  return turndown.turndown(input);
}
