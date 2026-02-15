export function convert(input: string): string {
  const data = JSON.parse(input);

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Input must be a non-empty JSON array.");
  }

  const headers = Object.keys(data[0]);

  const escapeCsvField = (value: unknown): string => {
    const str = String(value ?? "");
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const headerLine = headers.map(escapeCsvField).join(",");
  const rows = data.map((row: Record<string, unknown>) =>
    headers.map((h) => escapeCsvField(row[h])).join(",")
  );

  return [headerLine, ...rows].join("\n");
}
