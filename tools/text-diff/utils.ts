import { diffWords } from "diff";

export function computeDiff(
  a: string,
  b: string
): Array<{ value: string; added?: boolean; removed?: boolean }> {
  return diffWords(a, b);
}
