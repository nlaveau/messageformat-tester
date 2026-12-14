import { Component } from '@angular/core';
import { MatTabGroup, MatTab } from '@angular/material/tabs';
import { CheckMessageComponent } from './check-message/check-message.component';
import { CheckFileComponent } from './check-file/check-file.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [MatTabGroup, MatTab, CheckMessageComponent, CheckFileComponent]
})
export class AppComponent {
  public title = 'messageformat-tester';
  public lang = 'fr';
}
