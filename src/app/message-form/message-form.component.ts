import { Component, Output, EventEmitter, inject } from '@angular/core';
import {
  UntypedFormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import { LanguageService } from '../services/language.service';

import { MessageInfo } from '../models/message-info';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardContent
} from '@angular/material/card';
import { MatFormField, MatInput, MatError } from '@angular/material/input';
import { MatSelect, MatOption } from '@angular/material/select';
import { MatCheckbox } from '@angular/material/checkbox';

@Component({
  selector: 'app-message-form',
  templateUrl: './message-form.component.html',
  styleUrls: ['./message-form.component.scss'],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatFormField,
    MatSelect,
    MatOption,
    MatCheckbox,
    MatInput,
    MatError
  ]
})
export class MessageFormComponent {
  private fb = inject(UntypedFormBuilder);
  private languageService = inject(LanguageService);

  public languages = this.languageService.getLang();
  public useSourceMessage = false;

  public messageForm = this.fb.group({
    language: [null, Validators.required],
    sourceLanguage: null,
    sourceMessage: null,
    useSourceMessage: false,
    destinationMessage: [null, Validators.required]
  });

  @Output()
  public messageChange = new EventEmitter<MessageInfo>();

  constructor() {
    this.messageForm.valueChanges.subscribe(v => {
      this.useSourceMessage = v.useSourceMessage;
      if (this.messageForm.valid) {
        this.messageChange.emit(v);
      }
    });
  }
}
