import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DogCardModule } from './dog-card/dog-card.module';

@NgModule({
  declarations: [],
  imports: [BrowserModule, DogCardModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {
  ngDoBootstrap() {}
}
