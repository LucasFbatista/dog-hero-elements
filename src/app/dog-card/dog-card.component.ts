import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dog-card',
  templateUrl: './dog-card.component.html',
})
export class DogCardComponent {
  constructor(private router: Router){}
  ngOnInit() {
    this.router.navigate(['/home']);
  }
}
