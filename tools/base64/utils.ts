export function encode(input: string): string {
  try {
    return btoa(
      Array.from(new TextEncoder().encode(input), (byte) =>
        String.fromCodePoint(byte)
      ).join("")
    );
  } catch {
    throw new Error("Failed to encode input as Base64.");
  }
}

export function decode(input: string): string {
  try {
    const binary = atob(input.trim());
    const bytes = Uint8Array.from(binary, (ch) => ch.codePointAt(0)!);
    return new TextDecoder().decode(bytes);
  } catch {
    throw new Error("Invalid Base64 string.");
  }
}
