export function generate(
  length: number,
  options: { upper: boolean; lower: boolean; numbers: boolean; symbols: boolean }
): string {
  const chars: string[] = [];
  if (options.upper) chars.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if (options.lower) chars.push("abcdefghijklmnopqrstuvwxyz");
  if (options.numbers) chars.push("0123456789");
  if (options.symbols) chars.push("!@#$%^&*()_+-=[]{}|;:,.<>?");

  const pool = chars.join("");
  if (pool.length === 0) return "";

  const array = new Uint32Array(length);
  crypto.getRandomValues(array);

  return Array.from(array)
    .map((n) => pool[n % pool.length])
    .join("");
}
