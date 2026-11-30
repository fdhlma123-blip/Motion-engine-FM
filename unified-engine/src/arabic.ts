// Keep Arabic Unicode, diacritics, ZWNJ and ZWJ intact.
// Apply script shaping and bidi layout only in a renderer that supports RTL.
export function normalizeArabic(text: string): string {
  return text.normalize("NFC");
}

export function subtitleLines(text: string, maxChars = 42): string[] {
  if (!Number.isInteger(maxChars) || maxChars < 1) {
    throw new Error("maxChars must be a positive integer");
  }
  const words = normalizeArabic(text).trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? line + " " + word : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}
