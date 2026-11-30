// Preserve Arabic letters and diacritics. Renderer-specific shaping
// must happen at the rendering boundary with a compatible font/layout engine.
export function normalizeArabic(text: string): string {
  return text.normalize("NFC").replace(/[\u200B\u200C\u200D\uFEFF]/g, "");
}

export function subtitleLines(text: string, maxChars = 42): string[] {
  const words = normalizeArabic(text).trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? line + " " + word : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}
