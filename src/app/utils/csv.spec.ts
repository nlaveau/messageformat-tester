import { toCsv } from './csv';

describe('toCsv', () => {
  it('starts with a byte order mark and separates rows with CRLF', () => {
    expect(
      toCsv([
        ['a', 'b'],
        ['c', 'd']
      ])
    ).toBe('\uFEFF"a","b"\r\n"c","d"');
  });

  it('escapes quotes and keeps commas and line breaks inside fields', () => {
    expect(toCsv([['say "hi", then\nleave']])).toBe(
      '\uFEFF"say ""hi"", then\nleave"'
    );
  });

  it('keeps accented and non-Latin characters', () => {
    expect(toCsv([['Clé', '日本語']])).toBe('\uFEFF"Clé","日本語"');
  });

  it('keeps values that start like a formula as text', () => {
    expect(toCsv([['=SUM(A1)', '-5 items', '@user', 'a-b']])).toBe(
      `\uFEFF"'=SUM(A1)","'-5 items","'@user","a-b"`
    );
  });

  it('writes missing values as empty fields', () => {
    expect(toCsv([[null, undefined, 'x']])).toBe('\uFEFF"","","x"');
  });
});
