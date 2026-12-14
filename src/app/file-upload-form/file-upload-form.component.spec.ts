import { ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { UntypedFormBuilder } from '@angular/forms';
import { By } from '@angular/platform-browser';

import { FileUploadFormComponent } from './file-upload-form.component';

describe('FileUploadFormComponent', () => {
  let component: FileUploadFormComponent;
  let fixture: ComponentFixture<FileUploadFormComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [FileUploadFormComponent],
      providers: [UntypedFormBuilder]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FileUploadFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the file name when loading it', () => {
    const file = new File([''], 'test.json');
    component.file = file;
    fixture.componentRef.injector.get(ChangeDetectorRef).markForCheck();
    fixture.detectChanges();
    expect(
      fixture.debugElement.query(
        By.css('[data-test=file-upload-form--filename]')
      )
    ).toBeTruthy();
    expect(
      fixture.debugElement.query(
        By.css('[data-test=file-upload-form--filename]')
      ).nativeElement.textContent
    ).toBeTruthy();
    expect(
      fixture.debugElement.query(
        By.css('[data-test=file-upload-form--filename]')
      ).nativeElement.textContent
    ).toBe('test.json');
  });

  it('should show the file name once the selected file is read', async () => {
    const file = new File(['{"CORE":{"hello":"Hello"}}'], 'messages.json');
    const fileRead = new Promise(resolve =>
      component.fileChange.subscribe(resolve)
    );
    component.onFileChange({ target: { files: [file] } } as unknown as Event);
    await fileRead;
    fixture.detectChanges();
    expect(
      fixture.debugElement.query(
        By.css('[data-test=file-upload-form--filename]')
      ).nativeElement.textContent
    ).toBe('messages.json');
    expect(component.fileUploadForm.value.fileContent).toEqual({
      CORE: { hello: 'Hello' }
    });
  });
});
