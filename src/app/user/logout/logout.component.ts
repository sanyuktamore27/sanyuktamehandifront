import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-logout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.css']
})
export class UserLogoutComponent {
  userName = 'Priya Sharma';
  userPhone = '98765 43210';
  isLoggingOut = false;

  constructor(private router: Router) {
    // Login zalela user cha nav asel tar ghe
    const savedName = localStorage.getItem('userName');
    if (savedName) this.userName = savedName;
  }

  confirmLogout() {
    this.isLoggingOut = true;

    // 1.5 sec nantar logout - animation disayla
    setTimeout(() => {
      localStorage.removeItem('userName');
      localStorage.removeItem('userToken');
      localStorage.removeItem('selectedDesign');
      localStorage.clear();
      this.router.navigate(['/login']);
    }, 1500);
  }

  cancelLogout() {
    this.router.navigate(['/user/latest-bridal-designs']);
  }

  goToOrders() {
    this.router.navigate(['/user/my-previous-orders']);
  }
}