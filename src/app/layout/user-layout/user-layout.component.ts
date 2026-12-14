
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.css']
})
export class UserLayoutComponent implements OnInit {

  userName: string = 'Guest';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {

      const userData = localStorage.getItem('loggedInUser');

      if (userData) {

        try {

          const user = JSON.parse(userData);

          this.userName = user.name || 'Guest';

        } catch (error) {

          this.userName = 'Guest';

        }

      }

    }

  }

}
