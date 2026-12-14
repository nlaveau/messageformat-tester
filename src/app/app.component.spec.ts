import { TestBed, waitForAsync } from '@angular/core/testing';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatLegacyCardModule as MatCardModule } from '@angular/material/legacy-card';
import { AppComponent } from './app.component';
import { TranslationResultComponent } from './translation-result/translation-result.component';
import { ParsingResultComponent } from './parsing-result/parsing-result.component';
import { VariablesFormComponent } from './variables-form/variables-form.component';
import { VariableFormComponent } from './variables-form/variable-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MessageFormComponent } from './message-form/message-form.component';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacySelectModule as MatSelectModule } from '@angular/material/legacy-select';
import { MatLegacyRadioModule as MatRadioModule } from '@angular/material/legacy-radio';
import { MatLegacyCheckboxModule as MatCheckboxModule } from '@angular/material/legacy-checkbox';
import { MatLegacyTabsModule as MatTabsModule } from '@angular/material/legacy-tabs';
import { MatLegacyChipsModule as MatChipsModule } from '@angular/material/legacy-chips';
import { MatIconModule } from '@angular/material/icon';
import { MatLegacyTableModule as MatTableModule } from '@angular/material/legacy-table';
import { FileUploadFormComponent } from './file-upload-form/file-upload-form.component';
import { CheckFileResultComponent } from './check-file-result/check-file-result.component';
import { CheckFileComponent } from './check-file/check-file.component';
import { CheckMessageComponent } from './check-message/check-message.component';

describe('AppComponent', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [
        AppComponent,
        TranslationResultComponent,
        ParsingResultComponent,
        VariableFormComponent,
        VariablesFormComponent,
        MessageFormComponent,
        FileUploadFormComponent,
        CheckFileResultComponent,
        CheckFileComponent,
        CheckMessageComponent
      ],
      imports: [
        BrowserModule,
        FormsModule,
        BrowserAnimationsModule,
        MatCardModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatRadioModule,
        MatCheckboxModule,
        MatChipsModule,
        MatIconModule,
        MatTabsModule,
        MatTableModule,
        ReactiveFormsModule
      ]
    }).compileComponents();
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'messageformat-tester'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('messageformat-tester');
  });

  it('should render tab titles', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    console.log(compiled.innerHTML);
    expect(compiled.querySelector('*').textContent).toContain('Check Message');
    expect(compiled.querySelector('*').textContent).toContain('Check File');
  });
});
