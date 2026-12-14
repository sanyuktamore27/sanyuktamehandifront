
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  userName: string = 'Guest';

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {

    // Access localStorage only in the browser
    if (isPlatformBrowser(this.platformId)) {

      try {
        const userData = window.localStorage.getItem('loggedInUser');

        if (userData) {
          const user = JSON.parse(userData);
          this.userName = user?.name || 'Guest';
        }

      } catch (error) {
        console.error('Unable to read logged-in user:', error);
        this.userName = 'Guest';
      }

    }
  }
}
