interface ValidateResult {
  valid: boolean;
  error?: string;
}

export function validate(pattern: string, flags: string): ValidateResult {
  try {
    new RegExp(pattern, flags);
    return { valid: true };
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : "Invalid regular expression.",
    };
  }
}

export function test(pattern: string, flags: string, input: string): boolean {
  try {
    const regex = new RegExp(pattern, flags);
    return regex.test(input);
  } catch {
    return false;
  }
}
