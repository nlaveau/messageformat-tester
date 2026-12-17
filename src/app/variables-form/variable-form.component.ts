import { Component, Input } from '@angular/core';
import {
  UntypedFormGroup,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';

import { MFVar } from '../services/variables.service';
import { MatFormField, MatLabel, MatInput } from '@angular/material/input';
import { MatSelect, MatOption } from '@angular/material/select';

@Component({
  selector: 'app-variable-form',
  templateUrl: './variable-form.component.html',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatInput
  ]
})
export class VariableFormComponent {
  @Input()
  variable: MFVar;

  @Input()
  form: UntypedFormGroup;

  get isValid() {
    return this.form.controls[this.variable.name].valid;
  }
}
