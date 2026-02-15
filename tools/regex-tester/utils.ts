export function testRegex(
  pattern: string,
  flags: string,
  input: string
): { matches: Array<{ match: string; index: number; groups: string[] }>; error?: string } {
  if (!pattern) return { matches: [] };

  try {
    const re = new RegExp(pattern, flags);
    const matches: Array<{ match: string; index: number; groups: string[] }> = [];

    if (flags.includes("g")) {
      let m: RegExpExecArray | null;
      while ((m = re.exec(input)) !== null) {
        matches.push({
          match: m[0],
          index: m.index,
          groups: m.slice(1),
        });
        if (m[0].length === 0) re.lastIndex++;
      }
    } else {
      const m = re.exec(input);
      if (m) {
        matches.push({
          match: m[0],
          index: m.index,
          groups: m.slice(1),
        });
      }
    }

    return { matches };
  } catch (e) {
    return { matches: [], error: (e as Error).message };
  }
}
