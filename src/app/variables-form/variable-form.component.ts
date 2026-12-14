import {
  Component,
  Input,
  OnInit,
  ChangeDetectionStrategy
} from '@angular/core';
import { UntypedFormGroup, FormControl } from '@angular/forms';

import { MFVar } from '../services/variables.service';

@Component({
  selector: 'app-variable-form',
  templateUrl: './variable-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class VariableFormComponent implements OnInit {
  @Input()
  variable: MFVar;

  @Input()
  form: UntypedFormGroup;

  constructor() {}

  ngOnInit(): void {}

  get isValid() {
    return this.form.controls[this.variable.name].valid;
  }
}
