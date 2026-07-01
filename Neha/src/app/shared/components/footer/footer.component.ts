import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  email = '';
  subscribed = false;

  subscribeNewsletter(): void {
    if (this.email) {
      this.subscribed = true;
      this.email = '';
      setTimeout(() => this.subscribed = false, 4000);
    }
  }
}
