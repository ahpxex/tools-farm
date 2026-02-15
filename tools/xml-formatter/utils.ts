export function format(input: string, indent: number = 2): string {
  const trimmed = input.trim();
  if (!trimmed) return "";

  let formatted = "";
  let depth = 0;
  let inTag = false;
  let currentTag = "";
  const pad = (n: number) => " ".repeat(n * indent);

  // Remove existing whitespace between tags
  const xml = trimmed.replace(/>\s+</g, "><");

  for (let i = 0; i < xml.length; i++) {
    const char = xml[i];

    if (char === "<") {
      inTag = true;
      currentTag = "<";
      continue;
    }

    if (char === ">") {
      inTag = false;
      currentTag += ">";

      const isSelfClosing = currentTag.endsWith("/>");
      const isClosing = currentTag.startsWith("</");
      const isDeclaration = currentTag.startsWith("<?");

      if (isDeclaration) {
        formatted += pad(depth) + currentTag + "\n";
      } else if (isClosing) {
        depth--;
        formatted += pad(depth) + currentTag + "\n";
      } else if (isSelfClosing) {
        formatted += pad(depth) + currentTag + "\n";
      } else {
        // Check if the next character is text content (not a tag)
        const nextTagIndex = xml.indexOf("<", i + 1);
        if (nextTagIndex !== -1 && xml[nextTagIndex + 1] === "/") {
          const textContent = xml.substring(i + 1, nextTagIndex);
          if (textContent && !textContent.includes("<")) {
            formatted += pad(depth) + currentTag + textContent;
            // Find the closing tag
            const closingEnd = xml.indexOf(">", nextTagIndex);
            const closingTag = xml.substring(nextTagIndex, closingEnd + 1);
            formatted += closingTag + "\n";
            i = closingEnd;
            currentTag = "";
            continue;
          }
        }
        formatted += pad(depth) + currentTag + "\n";
        depth++;
      }

      currentTag = "";
      continue;
    }

    if (inTag) {
      currentTag += char;
    }
  }

  return formatted.trimEnd();
}
