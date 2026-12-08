// Code in lesson data is written with the surrounding indentation of the TypeScript source and
// with Python's own backslashes; `py` keeps the backslashes (String.raw) and strips the indent.
export function dedent(text: string) {
  const lines = text.replace(/^\n/, "").replace(/\s+$/, "").split("\n");
  const indent = Math.min(
    ...lines.filter((line) => line.trim()).map((line) => line.match(/^ */)![0].length),
  );
  return lines.map((line) => line.slice(indent)).join("\n");
}

export const py = (strings: TemplateStringsArray, ...values: unknown[]) =>
  dedent(String.raw(strings, ...values));

// The same for SQL and for English texts: the tag only tells the reader which language the text is.
export const sql = py;
export const en = py;
