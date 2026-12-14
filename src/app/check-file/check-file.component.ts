import { Component, ElementRef, inject } from '@angular/core';
import { FileInfo } from '../models/file-info';
import { FileParseError } from '../models/file-parse-error';
import { FileParsingService } from '../services/file-parsing.service';
import { FileUploadFormComponent } from '../file-upload-form/file-upload-form.component';
import { CheckFileResultComponent } from '../check-file-result/check-file-result.component';

@Component({
  selector: 'app-check-file',
  templateUrl: './check-file.component.html',
  styleUrls: ['./check-file.component.scss'],
  imports: [FileUploadFormComponent, CheckFileResultComponent]
})
export class CheckFileComponent {
  private fileParsingService = inject(FileParsingService);

  public fileParseErrors: FileParseError[];
  public fileInfo: FileInfo = null;
  public ['data-test']: string;

  constructor() {
    const element = inject(ElementRef);

    this['data-test'] = element.nativeElement.getAttribute('data-test');
  }

  onFileChange(fileInfo: FileInfo) {
    this.fileInfo = fileInfo;
    this.fileParseErrors = null;
  }

  onSubmitFile(fileInfo: FileInfo) {
    this.fileParseErrors = this.fileParsingService.parseFile(fileInfo);
  }
}
