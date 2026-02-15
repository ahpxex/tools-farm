function base64UrlDecode(segment: string): string {
  // Convert base64url to standard base64
  let base64 = segment.replace(/-/g, "+").replace(/_/g, "/");

  // Pad with '=' to make length a multiple of 4
  const pad = base64.length % 4;
  if (pad === 2) base64 += "==";
  else if (pad === 3) base64 += "=";

  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (ch) => ch.codePointAt(0)!);
  return new TextDecoder().decode(bytes);
}

export function decode(token: string): { header: object; payload: object } {
  const trimmed = token.trim();
  const parts = trimmed.split(".");

  if (parts.length !== 3) {
    throw new Error(
      "Invalid JWT format. A JWT must have exactly three dot-separated parts."
    );
  }

  try {
    const header = JSON.parse(base64UrlDecode(parts[0]));
    const payload = JSON.parse(base64UrlDecode(parts[1]));
    return { header, payload };
  } catch {
    throw new Error("Failed to decode JWT. Ensure the token is valid.");
  }
}
