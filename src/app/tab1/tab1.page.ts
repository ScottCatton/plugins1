import { Component } from '@angular/core';
import {
  EmailComposer,
  HasAccountResult,
  OpenOptions,
} from 'capacitor-email-composer';
@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  constructor() {}
  openEmail() {
    EmailComposer.hasAccount()
      .then((result: HasAccountResult) => {
        if (result) {
          EmailComposer.open({
            to: ['scottcatt@gmail.com'],
            subject: 'Email Button Clicked!',
            body: 'This is a test email from the Ionic application.',
          });
        }
      })
      .catch((error) => {
        console.log('Error checking email account: ', error);
      });
  }
}
