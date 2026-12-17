import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Output,
  inject
} from '@angular/core';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import {
  UntypedFormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import {
  MatChipInputEvent,
  MatChipGrid,
  MatChipRow,
  MatChipRemove,
  MatChipInput
} from '@angular/material/chips';
import { LanguageService } from '../services/language.service';
import { FileInfo } from '../models/file-info';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardContent
} from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatSelect, MatOption } from '@angular/material/select';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-file-upload-form',
  templateUrl: './file-upload-form.component.html',
  styleUrls: ['./file-upload-form.component.scss'],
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
    MatButton,
    MatLabel,
    MatChipGrid,
    MatChipRow,
    MatIcon,
    MatChipRemove,
    MatChipInput
  ]
})
export class FileUploadFormComponent {
  private fb = inject(UntypedFormBuilder);
  private languageService = inject(LanguageService);
  private changeDetectorRef = inject(ChangeDetectorRef);

  public readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  public languages = this.languageService.getLang();
  public allowList: string[] = ['CORE'];
  file: File;

  public fileUploadForm = this.fb.group({
    language: [null, Validators.required],
    fileContent: [null, Validators.required],
    allowList: [this.allowList, Validators.required],
    rawFile: [null]
  });

  @Output()
  public submitFile = new EventEmitter<FileInfo>();

  @Output()
  public fileChange = new EventEmitter<FileInfo>();

  onFileChange(event: Event) {
    const reader = new FileReader();
    const files = (event.target as HTMLInputElement).files;

    if (files && files.length) {
      const file = files[0];
      reader.readAsText(file, 'utf-8');

      reader.onload = () => {
        this.file = file;
        this.fileUploadForm.patchValue({
          fileContent: JSON.parse(reader.result.toString()),
          rawFile: file
        });
        this.fileChange.emit(this.fileUploadForm.value);
        // The file is read asynchronously, outside of any template event
        this.changeDetectorRef.markForCheck();
      };
    }
  }

  add(event: MatChipInputEvent): void {
    const input = event.input;
    const value = event.value;

    // Add our fruit
    if ((value || '').trim()) {
      this.allowList.push(value.trim());
      this.fileUploadForm.patchValue({ allowList: this.allowList });
    }

    // Reset the input value
    if (input) {
      input.value = '';
    }
  }

  remove(prefix: string): void {
    const index = this.allowList.indexOf(prefix);

    if (index >= 0) {
      this.allowList.splice(index, 1);
      this.fileUploadForm.patchValue({ allowList: this.allowList });
    }
  }

  checkFileFormat() {
    this.submitFile.emit(this.fileUploadForm.value);
  }
}
