export function encode(input: string): string {
  try {
    return encodeURIComponent(input);
  } catch {
    throw new Error("Failed to URL-encode the input.");
  }
}

export function decode(input: string): string {
  try {
    return decodeURIComponent(input.trim());
  } catch {
    throw new Error("Invalid URL-encoded string.");
  }
}
