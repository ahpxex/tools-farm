import QRCode from "qrcode";

export async function generate(input: string): Promise<string> {
  return QRCode.toDataURL(input);
}
