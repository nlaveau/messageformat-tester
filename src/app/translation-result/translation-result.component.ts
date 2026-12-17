import { Component, Input, OnChanges, inject } from '@angular/core';
import {
  TranslationService,
  TranslationResult
} from '../services/translation.service';
import { MessageVariables } from '../models/message-variables';
import { MessageInfo } from '../models/message-info';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardContent
} from '@angular/material/card';

@Component({
  selector: 'app-translation-result',
  templateUrl: './translation-result.component.html',
  styleUrls: ['./translation-result.component.scss'],
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent]
})
export class TranslationResultComponent implements OnChanges {
  private translationService = inject(TranslationService);

  @Input()
  public message: MessageInfo;

  @Input()
  public vars: MessageVariables;

  public result: TranslationResult;
  public sourceResult: TranslationResult;

  ngOnChanges() {
    this.result = this.translationService.interpolate(
      this.message.destinationMessage,
      this.message.language,
      this.vars
    );
    if (this.message?.useSourceMessage) {
      this.sourceResult = this.translationService.interpolate(
        this.message.sourceMessage,
        this.message.sourceLanguage,
        this.vars
      );
    }
  }
}
