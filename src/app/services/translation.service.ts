import { Injectable } from '@angular/core';
import MessageFormat from '@messageformat/core';
import * as PluralCategories from 'make-plural/pluralCategories';
import { MessageVariables } from '../models/message-variables';
import { getParseErrorMessage } from '../models/parse-error-location';

export interface TranslationResult {
  translation?: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  constructor() {}

  public interpolate(
    message: string,
    language: string,
    variables: MessageVariables
  ) {
    try {
      const messageFun = new MessageFormat(language).compile(message);
      const translation = messageFun(variables);
      return { translation };
    } catch (e) {
      const name = e instanceof Error ? e.name : 'Error';
      const error = `${name}: ${getParseErrorMessage(
        e,
        PluralCategories[language]
      )}`;
      return { error };
    }
  }
}
