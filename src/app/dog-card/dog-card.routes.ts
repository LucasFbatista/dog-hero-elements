import { RouterModule, Routes } from '@angular/router';
import { DogCardComponent } from './dog-card.component';
import { HomeComponent } from './components/home/home.component';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';

export const dogCardRoutes: Routes = [
  {
    path: '',
    component: DogCardComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'home',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '',
  }
];

@NgModule({
    imports:[RouterModule.forRoot(dogCardRoutes, { useHash: true })],
    exports: [RouterModule],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DogCardRoutingModule {}
