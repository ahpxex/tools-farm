export function convert(value: string, fromBase: number, toBase: number): string {
  if (!value.trim()) return "";
  const decimal = parseInt(value, fromBase);
  if (isNaN(decimal)) return "Invalid input";
  return decimal.toString(toBase).toUpperCase();
}
