import { NgModule, Injector, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DogCardComponent } from './dog-card.component';
import { createCustomElement } from '@angular/elements';
import { DogCardRoutingModule } from './dog-card.routes';

@NgModule({
  declarations: [DogCardComponent],
  imports: [BrowserModule, DogCardRoutingModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DogCardModule {
  constructor(private injector: Injector) {
    const el = createCustomElement(DogCardComponent, { injector: this.injector });
    if (!customElements.get('dog-hero-element')) {
      customElements.define('dog-hero-element', el);
    }
  }
}
