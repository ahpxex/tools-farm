export function generate(width: number, height: number, bg: string, text: string): string {
  const displayText = text || `${width}x${height}`;
  const fontSize = Math.max(12, Math.min(width, height) / 8);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="${bg}" />
    <text
      x="50%"
      y="50%"
      dominant-baseline="central"
      text-anchor="middle"
      font-family="monospace"
      font-size="${fontSize}"
      fill="#ffffff"
    >${displayText}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
