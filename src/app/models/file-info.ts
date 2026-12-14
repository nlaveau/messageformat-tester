export type JsonValue =
  string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export type JsonObject = Record<string, JsonValue>;

export interface FileInfo {
  language: string;
  fileContent: JsonObject;
  allowList: string[];
  rawFile: File;
}
