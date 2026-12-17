import { Component, Input, OnChanges, inject } from '@angular/core';
import {
  ParsingService,
  MFTokenizationResult
} from '../services/parsing.service';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardContent
} from '@angular/material/card';

@Component({
  selector: 'app-parsing-result',
  templateUrl: './parsing-result.component.html',
  styleUrls: ['./parsing-result.component.scss'],
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent]
})
export class ParsingResultComponent implements OnChanges {
  private parsingService = inject(ParsingService);

  @Input()
  public message: string;

  @Input()
  public lang: string;

  public analysis: MFTokenizationResult;

  ngOnChanges() {
    this.analysis = this.parsingService.tokenize(this.message, this.lang);
  }
}
