export function toDate(timestamp: number): string {
  return new Date(timestamp * 1000).toISOString();
}

export function toTimestamp(date: string): number {
  const ms = new Date(date).getTime();
  if (isNaN(ms)) throw new Error("Invalid date string");
  return Math.floor(ms / 1000);
}

export function now(): number {
  return Math.floor(Date.now() / 1000);
}
