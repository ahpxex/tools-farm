export function generate(min: number, max: number, count: number): number[] {
  const results: number[] = [];
  for (let i = 0; i < count; i++) {
    results.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return results;
}
