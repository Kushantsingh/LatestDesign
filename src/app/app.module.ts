import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { PatrioticNavbarComponent } from './components/patriotic-navbar/patriotic-navbar.component';
import { PatrioticHeroComponent } from './components/patriotic-hero/patriotic-hero.component';
import { ContentSectionComponent } from './components/content-section/content-section.component';

@NgModule({
  declarations: [
    AppComponent,
    PatrioticNavbarComponent,
    PatrioticHeroComponent,
    ContentSectionComponent,
  ],
  imports: [BrowserModule, CommonModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
