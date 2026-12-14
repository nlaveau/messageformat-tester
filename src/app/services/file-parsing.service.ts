import { Injectable } from '@angular/core';
import { FileInfo, JsonObject, JsonValue } from '../models/file-info';
import { parse, ParseOptions } from '@messageformat/parser';
import * as PluralCategories from 'make-plural/pluralCategories';
import { FileParseError } from '../models/file-parse-error';
import { getParseErrorLocation } from '../models/parse-error-location';

type PluralLocale = Required<Pick<ParseOptions, 'cardinal' | 'ordinal'>>;

@Injectable({
  providedIn: 'root'
})
export class FileParsingService {
  parseFile(fileInfo: FileInfo): FileParseError[] {
    const errors = [];
    const messageMap = this.parseFileToKeyValueMap(fileInfo);
    const locale = this.getLocale(fileInfo.language);

    for (const [key, value] of messageMap) {
      this.parseMessage(key, value, locale, errors);
    }

    return errors;
  }

  private parseMessage(
    key: string,
    message: string,
    locale: PluralLocale,
    errors: FileParseError[]
  ) {
    try {
      parse(message, locale);
    } catch (parsingError) {
      const location = getParseErrorLocation(message, parsingError, locale);
      errors.push(
        new FileParseError(
          key,
          message,
          location ? location.message : parsingError.message
        )
      );
    }
  }

  private getLocale(lang: string): PluralLocale {
    return {
      cardinal: PluralCategories[lang].cardinal,
      ordinal: PluralCategories[lang].ordinal
    };
  }

  private parseFileToKeyValueMap(fileInfo: FileInfo): Map<string, string> {
    const result = new Map();
    this.getKeyValueMapFromObject(
      fileInfo.fileContent,
      '',
      result,
      fileInfo.allowList
    );
    return result;
  }

  private getKeyValueMapFromObject(
    obj: JsonObject | JsonValue[],
    prefix: string,
    map: Map<string, string>,
    allowList: string[]
  ) {
    for (const key in obj) {
      if (Array.isArray(obj[key]) || typeof obj[key] === 'object') {
        const tmpKey = `${prefix}${key}.`;
        if (this.isAllowedKey(tmpKey, allowList)) {
          this.getKeyValueMapFromObject(
            obj[key] as JsonObject | JsonValue[],
            tmpKey,
            map,
            allowList
          );
        }
      } else {
        map.set(prefix + key, obj[key] as string);
      }
    }
  }

  private isAllowedKey(key: string, allowList: string[]) {
    for (const allowedKey of allowList) {
      if (key.startsWith(allowedKey)) {
        return true;
      }
    }
    return false;
  }
}
