interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validate(json: string, schema: string): ValidationResult {
  const errors: string[] = [];

  let data: unknown;
  let schemaParsed: Record<string, unknown>;

  try {
    data = JSON.parse(json);
  } catch {
    return { valid: false, errors: ["Invalid JSON: failed to parse input data."] };
  }

  try {
    schemaParsed = JSON.parse(schema) as Record<string, unknown>;
  } catch {
    return { valid: false, errors: ["Invalid Schema: failed to parse JSON Schema."] };
  }

  if (typeof schemaParsed !== "object" || schemaParsed === null || Array.isArray(schemaParsed)) {
    return { valid: false, errors: ["Schema must be a JSON object."] };
  }

  const expectedType = schemaParsed.type as string | undefined;

  if (expectedType) {
    const actualType = getJsonType(data);
    if (expectedType !== actualType) {
      errors.push(
        `Type mismatch: expected "${expectedType}" but got "${actualType}".`
      );
    }
  }

  if (
    expectedType === "object" &&
    typeof data === "object" &&
    data !== null &&
    !Array.isArray(data)
  ) {
    const required = schemaParsed.required;
    if (Array.isArray(required)) {
      const dataObj = data as Record<string, unknown>;
      for (const field of required) {
        if (typeof field === "string" && !(field in dataObj)) {
          errors.push(`Missing required field: "${field}".`);
        }
      }
    }

    const properties = schemaParsed.properties as
      | Record<string, Record<string, unknown>>
      | undefined;

    if (properties && typeof properties === "object") {
      const dataObj = data as Record<string, unknown>;
      for (const [key, propSchema] of Object.entries(properties)) {
        if (key in dataObj && propSchema.type) {
          const fieldType = getJsonType(dataObj[key]);
          if (fieldType !== propSchema.type) {
            errors.push(
              `Field "${key}": expected type "${propSchema.type}" but got "${fieldType}".`
            );
          }
        }
      }
    }
  }

  if (
    expectedType === "array" &&
    Array.isArray(data) &&
    schemaParsed.items &&
    typeof schemaParsed.items === "object"
  ) {
    const itemSchema = schemaParsed.items as Record<string, unknown>;
    if (itemSchema.type) {
      data.forEach((item, index) => {
        const itemType = getJsonType(item);
        if (itemType !== itemSchema.type) {
          errors.push(
            `Item [${index}]: expected type "${itemSchema.type}" but got "${itemType}".`
          );
        }
      });
    }
  }

  return { valid: errors.length === 0, errors };
}

function getJsonType(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}
