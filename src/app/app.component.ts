import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: false
})
export class AppComponent {
  title = 'India WRIS';
  language: 'en' | 'hi' = 'en';

  setLanguage(language: 'en' | 'hi'): void {
    this.language = language;
  }
}
