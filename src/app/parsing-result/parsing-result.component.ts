import {
  Component,
  OnInit,
  Input,
  OnChanges,
  ChangeDetectionStrategy
} from '@angular/core';
import {
  ParsingService,
  MFTokenizationResult
} from '../services/parsing.service';

@Component({
  selector: 'app-parsing-result',
  templateUrl: './parsing-result.component.html',
  styleUrls: ['./parsing-result.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class ParsingResultComponent implements OnInit, OnChanges {
  @Input()
  public message: string;

  @Input()
  public lang: string;

  public analysis: MFTokenizationResult;

  constructor(private parsingService: ParsingService) {}

  ngOnInit(): void {}

  ngOnChanges() {
    this.analysis = this.parsingService.tokenize(this.message, this.lang);
  }
}
