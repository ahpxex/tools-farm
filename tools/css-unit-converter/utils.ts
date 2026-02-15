export function convert(
  value: number,
  fromUnit: string,
  basePx: number
): Record<string, string> {
  let px: number;
  switch (fromUnit) {
    case "rem":
    case "em":
      px = value * basePx;
      break;
    case "pt":
      px = value * (4 / 3);
      break;
    case "%":
      px = (value / 100) * basePx;
      break;
    default:
      px = value;
  }

  const round = (n: number) => (Math.round(n * 10000) / 10000).toString();

  return {
    px: round(px),
    rem: round(px / basePx),
    em: round(px / basePx),
    pt: round(px * 0.75),
    "%": round((px / basePx) * 100),
  };
}
