import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private static LANGUAGES: string[] = [
    'de',
    'en',
    'es',
    'fr',
    'it',
    'ja',
    'ko',
    'nl',
    'pt',
    'ru'
  ];

  getLang() {
    return LanguageService.LANGUAGES;
  }
}
