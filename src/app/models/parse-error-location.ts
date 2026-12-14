export interface ParseErrorLocation {
  /** Offset of the first character of the error in the message */
  start: number;
  /** Offset just after the error in the message */
  end: number;
  /** Error description, without the source excerpt the parser appends */
  message: string;
}

export interface PluralKeys {
  cardinal: string[];
  ordinal: string[];
}

const LOCATION_REGEXP = /^(?:\w*Error: )?(.*) at line (\d+) col (\d+):/;
const INVALID_KEY_REGEXP =
  /^The (plural|selectordinal) case \S+ is not valid in this locale$/;

/**
 * Remove the "at line L col C:" suffix and source excerpt that
 * @messageformat/parser appends to its error messages.
 */
export function getParseErrorMessage(
  error: unknown,
  pluralKeys?: PluralKeys
): string {
  const text = error instanceof Error ? error.message : String(error);
  const match = LOCATION_REGEXP.exec(text);
  return match ? describe(match[1], pluralKeys) : text;
}

/**
 * @messageformat/parser errors only carry their position inside their text:
 * "<description> at line L col C:" followed by an excerpt of the source.
 * Recover the offsets so the faulty word can be highlighted.
 */
export function getParseErrorLocation(
  source: string,
  error: unknown,
  pluralKeys?: PluralKeys
): ParseErrorLocation | undefined {
  const text = error instanceof Error ? error.message : String(error);
  const match = LOCATION_REGEXP.exec(text);
  if (!match) {
    return undefined;
  }
  const line = Number(match[2]);
  const col = Number(match[3]);
  const lines = source.split('\n');
  let start = 0;
  for (let i = 0; i < line - 1 && i < lines.length; i++) {
    start += lines[i].length + 1;
  }
  start = Math.min(start + col - 1, source.length);
  // The parser points at the token, which may start with whitespace
  while (start < source.length && /\s/.test(source[start])) {
    start++;
  }
  // Highlight the whole word, or at least one character
  let end = Math.min(start + 1, source.length);
  while (end < source.length && /[^\s{},]/.test(source[end])) {
    end++;
  }
  return { start, end, message: describe(match[1], pluralKeys) };
}

function describe(message: string, pluralKeys?: PluralKeys): string {
  const match = INVALID_KEY_REGEXP.exec(message);
  if (!match || !pluralKeys) {
    return message;
  }
  const keys = match[1] === 'plural' ? pluralKeys.cardinal : pluralKeys.ordinal;
  return `${message}. Valid ${match[1]} keys for this locale are ${keys
    .map(key => `\`${key}\``)
    .join(', ')}, and explicit keys like \`=0\`.`;
}
