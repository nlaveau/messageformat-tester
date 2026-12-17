import { Component, ElementRef, Input, inject } from '@angular/core';
import { FileParseError } from '../models/file-parse-error';
import { downloadCsv, toCsv } from '../utils/csv';
import { FileInfo } from '../models/file-info';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardContent
} from '@angular/material/card';
import {
  MatTable,
  MatColumnDef,
  MatHeaderCellDef,
  MatHeaderCell,
  MatCellDef,
  MatCell,
  MatHeaderRowDef,
  MatHeaderRow,
  MatRowDef,
  MatRow
} from '@angular/material/table';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-check-file-result',
  templateUrl: './check-file-result.component.html',
  styleUrls: ['./check-file-result.component.scss'],
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatTable,
    MatColumnDef,
    MatHeaderCellDef,
    MatHeaderCell,
    MatCellDef,
    MatCell,
    MatHeaderRowDef,
    MatHeaderRow,
    MatRowDef,
    MatRow,
    MatButton
  ]
})
export class CheckFileResultComponent {
  displayedColumns: string[] = ['key', 'message', 'error'];
  ['data-test']: string;

  constructor() {
    const element = inject(ElementRef);

    this['data-test'] = element.nativeElement.getAttribute('data-test');
  }

  @Input()
  public parseErrors: FileParseError[];

  @Input()
  public fileInfo: FileInfo;

  exportAsCsv() {
    const rows = this.parseErrors.map(({ key, message, error }) => [
      key,
      message,
      error
    ]);
    downloadCsv(
      toCsv([['Key', 'Message', 'Error'], ...rows]),
      this.getExportFileName()
    );
  }

  private getExportFileName() {
    const uploadedFileName = this.fileInfo.rawFile.name.split('.json')[0];
    return `${uploadedFileName}-parse-errors.csv`;
  }
}
