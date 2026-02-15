const UNITS = ["B", "KB", "MB", "GB", "TB"] as const;

const BYTES_MAP: Record<string, number> = {
  B: 1,
  KB: 1024,
  MB: 1024 ** 2,
  GB: 1024 ** 3,
  TB: 1024 ** 4,
};

export function convert(value: number, fromUnit: string): Record<string, string> {
  const bytes = value * (BYTES_MAP[fromUnit] ?? 1);
  const result: Record<string, string> = {};
  for (const unit of UNITS) {
    const converted = bytes / BYTES_MAP[unit];
    result[unit] = converted % 1 === 0 ? String(converted) : converted.toFixed(6);
  }
  return result;
}
