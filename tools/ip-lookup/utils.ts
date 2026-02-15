interface IpAnalysis {
  version: string;
  binary: string;
  isPrivate: boolean;
  isLoopback: boolean;
  isMulticast: boolean;
}

export function analyze(ip: string): IpAnalysis | null {
  const trimmed = ip.trim();

  if (isValidIPv4(trimmed)) {
    return analyzeIPv4(trimmed);
  }

  if (isValidIPv6(trimmed)) {
    return analyzeIPv6(trimmed);
  }

  return null;
}

function isValidIPv4(ip: string): boolean {
  const parts = ip.split(".");
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    const num = Number(part);
    return /^\d{1,3}$/.test(part) && num >= 0 && num <= 255;
  });
}

function isValidIPv6(ip: string): boolean {
  try {
    const expanded = expandIPv6(ip);
    const groups = expanded.split(":");
    if (groups.length !== 8) return false;
    return groups.every((g) => /^[0-9a-fA-F]{1,4}$/.test(g));
  } catch {
    return false;
  }
}

function expandIPv6(ip: string): string {
  if (ip.includes("::")) {
    const halves = ip.split("::");
    if (halves.length > 2) throw new Error("Invalid IPv6");
    const left = halves[0] ? halves[0].split(":") : [];
    const right = halves[1] ? halves[1].split(":") : [];
    const missing = 8 - left.length - right.length;
    if (missing < 0) throw new Error("Invalid IPv6");
    const middle = Array(missing).fill("0");
    return [...left, ...middle, ...right].join(":");
  }
  return ip;
}

function analyzeIPv4(ip: string): IpAnalysis {
  const octets = ip.split(".").map(Number);
  const binary = octets.map((o) => o.toString(2).padStart(8, "0")).join(".");

  const isPrivate =
    octets[0] === 10 ||
    (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) ||
    (octets[0] === 192 && octets[1] === 168);

  const isLoopback = octets[0] === 127;
  const isMulticast = octets[0] >= 224 && octets[0] <= 239;

  return { version: "IPv4", binary, isPrivate, isLoopback, isMulticast };
}

function analyzeIPv6(ip: string): IpAnalysis {
  const expanded = expandIPv6(ip);
  const groups = expanded.split(":");
  const binary = groups
    .map((g) => parseInt(g, 16).toString(2).padStart(16, "0"))
    .join(":");

  const full = groups.map((g) => g.padStart(4, "0")).join("");
  const isLoopback = full === "00000000000000000000000000000001";
  const firstGroup = parseInt(groups[0], 16);
  const isMulticast = (firstGroup & 0xff00) === 0xff00;
  const isPrivate = (firstGroup & 0xffc0) === 0xfc00;

  return { version: "IPv6", binary, isPrivate, isLoopback, isMulticast };
}
