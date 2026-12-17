import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FileParseError } from '../models/file-parse-error';
import { By } from '@angular/platform-browser';

import { CheckFileResultComponent } from './check-file-result.component';
import { MatCardModule } from '@angular/material/card';

describe('CheckFileResultComponent', () => {
  let component: CheckFileResultComponent;
  let fixture: ComponentFixture<CheckFileResultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatCardModule, CheckFileResultComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckFileResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('if there are parse errors then show details', () => {
    fixture.componentRef.setInput('parseErrors', [
      new FileParseError('test', 'test', 'test')
    ]);
    fixture.detectChanges();
    expect(
      fixture.debugElement.query(
        By.css(`[data-test="check-file-result--errors"]`)
      )
    ).toBeTruthy();
    expect(
      fixture.debugElement.query(
        By.css(`[data-test="check-file-result--no-errors-message"]`)
      )
    ).not.toBeTruthy();
  });

  it('exports the parse errors as a CSV file named after the upload', async () => {
    // jsdom has no object URLs
    URL.createObjectURL = vi.fn().mockReturnValue('blob:csv');
    URL.revokeObjectURL = vi.fn();
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => undefined);
    fixture.componentRef.setInput('fileInfo', {
      rawFile: new File(['{}'], 'fr-FR.json')
    });
    fixture.componentRef.setInput('parseErrors', [
      new FileParseError('greeting', 'Bonjour {name', 'Unexpected end')
    ]);

    component.exportAsCsv();

    const blob: Blob = vi.mocked(URL.createObjectURL).mock.calls[0][0] as Blob;
    const bytes = new Uint8Array(await blob.arrayBuffer());
    // UTF-8 byte order mark, which Blob.text() would strip
    expect([...bytes.slice(0, 3)]).toEqual([0xef, 0xbb, 0xbf]);
    expect(new TextDecoder().decode(bytes)).toBe(
      '"Key","Message","Error"\r\n"greeting","Bonjour {name","Unexpected end"'
    );
    const link = click.mock.contexts[0] as HTMLAnchorElement;
    expect(link.download).toBe('fr-FR-parse-errors.csv');
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:csv');
    click.mockRestore();
  });

  it('if there are not parse errors then show message', () => {
    fixture.componentRef.setInput('parseErrors', []);
    fixture.detectChanges();
    expect(
      fixture.debugElement.query(
        By.css(`[data-test="check-file-result--errors"]`)
      )
    ).not.toBeTruthy();
    expect(
      fixture.debugElement.query(
        By.css(`[data-test="check-file-result--no-errors-message"]`)
      )
    ).toBeTruthy();
  });

  it('if there are not parse errors data available then hide content', () => {
    fixture.componentRef.setInput('parseErrors', null);
    fixture.detectChanges();
    expect(
      fixture.debugElement.query(
        By.css(`[data-test="check-file-result--errors"]`)
      )
    ).not.toBeTruthy();
    expect(
      fixture.debugElement.query(
        By.css(`[data-test="check-file-result--no-errors-message"]`)
      )
    ).not.toBeTruthy();
  });
});
