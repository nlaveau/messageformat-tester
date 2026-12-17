import { Component } from '@angular/core';
import { MessageInfo } from '../models/message-info';
import { MessageVariables } from '../models/message-variables';
import { MessageFormComponent } from '../message-form/message-form.component';
import { ParsingResultComponent } from '../parsing-result/parsing-result.component';
import { VariablesFormComponent } from '../variables-form/variables-form.component';
import { TranslationResultComponent } from '../translation-result/translation-result.component';

@Component({
  selector: 'app-check-message',
  templateUrl: './check-message.component.html',
  styleUrls: ['./check-message.component.scss'],
  imports: [
    MessageFormComponent,
    ParsingResultComponent,
    VariablesFormComponent,
    TranslationResultComponent
  ]
})
export class CheckMessageComponent {
  public vars: MessageVariables = { no: 1 };

  public message: MessageInfo = {
    language: 'en',
    destinationMessage: '',
    useSourceMessage: false,
    sourceMessage: undefined,
    sourceLanguage: 'en'
  };

  public updateVars(variables: MessageVariables) {
    this.vars = variables;
  }

  onMessageChange(messageFormResult: MessageInfo) {
    this.message = messageFormResult;
  }
}
