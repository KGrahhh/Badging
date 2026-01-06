import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
})
export class About {
  showMore = false;

  showGift() {
    this.showMore = true;
  }
}
