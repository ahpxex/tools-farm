function inferType(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) {
    if (value.length === 0) return "unknown[]";
    return inferType(value[0]) + "[]";
  }
  if (typeof value === "object") return "object";
  return typeof value;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function generateInterfaces(
  obj: Record<string, unknown>,
  name: string,
  interfaces: string[]
): string {
  const lines: string[] = [];
  lines.push(`export interface ${name} {`);

  for (const [key, value] of Object.entries(obj)) {
    if (value === null) {
      lines.push(`  ${key}: null;`);
    } else if (Array.isArray(value)) {
      if (value.length > 0 && typeof value[0] === "object" && value[0] !== null) {
        const childName = capitalize(key.replace(/s$/, ""));
        generateInterfaces(value[0] as Record<string, unknown>, childName, interfaces);
        lines.push(`  ${key}: ${childName}[];`);
      } else {
        const itemType = value.length > 0 ? inferType(value[0]) : "unknown";
        lines.push(`  ${key}: ${itemType}[];`);
      }
    } else if (typeof value === "object") {
      const childName = capitalize(key);
      generateInterfaces(value as Record<string, unknown>, childName, interfaces);
      lines.push(`  ${key}: ${childName};`);
    } else {
      lines.push(`  ${key}: ${typeof value};`);
    }
  }

  lines.push("}");
  interfaces.push(lines.join("\n"));
  return name;
}

export function convert(json: string, rootName: string = "Root"): string {
  const parsed = JSON.parse(json);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("Input must be a JSON object");
  }
  const interfaces: string[] = [];
  generateInterfaces(parsed as Record<string, unknown>, rootName, interfaces);
  return interfaces.reverse().join("\n\n");
}
