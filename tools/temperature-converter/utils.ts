export function convert(
  value: number,
  from: string
): { celsius: number; fahrenheit: number; kelvin: number } {
  let c: number;
  switch (from) {
    case "fahrenheit":
      c = (value - 32) * (5 / 9);
      break;
    case "kelvin":
      c = value - 273.15;
      break;
    default:
      c = value;
  }
  return {
    celsius: Math.round(c * 100) / 100,
    fahrenheit: Math.round((c * (9 / 5) + 32) * 100) / 100,
    kelvin: Math.round((c + 273.15) * 100) / 100,
  };
}
