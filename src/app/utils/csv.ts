// Characters that make a spreadsheet read a cell as a formula
const FORMULA_PREFIXES = ['=', '+', '-', '@', '\t', '\r'];

function toCsvField(value: string): string {
  let field = value ?? '';
  // Keep a leading formula character as text (CSV injection)
  if (FORMULA_PREFIXES.some(prefix => field.startsWith(prefix))) {
    field = `'${field}`;
  }
  return `"${field.replace(/"/g, '""')}"`;
}

/**
 * Builds an RFC 4180 CSV document. Every field is quoted, and the
 * document starts with a byte order mark so Excel reads it as UTF-8.
 */
export function toCsv(rows: string[][]): string {
  return '\uFEFF' + rows.map(row => row.map(toCsvField).join(',')).join('\r\n');
}

export function downloadCsv(content: string, fileName: string): void {
  const url = URL.createObjectURL(
    new Blob([content], { type: 'text/csv;charset=utf-8' })
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
