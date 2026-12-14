
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {

  constructor(
    private router: Router,
    private api: ApiService
  ) {}

  loading = true;
  errorMessage = '';

  totalAppointments = 0;
  pendingAppointments = 0;
  confirmedAppointments = 0;
  completedAppointments = 0;

  recent: any[] = [];

  stats: any[] = [];

  ngOnInit(): void {
    this.loadDashboardData();
  }

  go(path: string): void {
    this.router.navigate([path]);
  }

  loadDashboardData(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api.getBookings().subscribe({
      next: (response: any) => {

        const bookings = response.bookings || response.data || [];

        this.totalAppointments = bookings.length;

        this.pendingAppointments = bookings.filter(
          (b: any) => (b.status || '').toLowerCase() === 'pending'
        ).length;

        this.confirmedAppointments = bookings.filter(
          (b: any) => (b.status || '').toLowerCase() === 'confirmed'
        ).length;

        this.completedAppointments = bookings.filter(
          (b: any) => (b.status || '').toLowerCase() === 'completed'
        ).length;

        this.recent = bookings.slice(0, 5).map((b: any) => ({
          name: b.name || 'Customer',
          design: b.design || 'Mehndi Design',
          date: this.formatDate(b.date),
          price: this.formatPrice(b.price),
          status: b.status || 'Pending'
        }));

        this.updateStats();
        this.loading = false;
      },

      error: (error: any) => {
        console.error('Dashboard Booking Error:', error);

        this.errorMessage =
          error.error?.message || 'Appointments load hot nahit.';

        this.loading = false;
      }
    });
  }

  updateStats(): void {
    this.stats = [
      {
        label: 'Total Appointments',
        value: this.totalAppointments,
        sub: 'All Bookings',
        icon: '📅',
        color: '#ff6b9d'
      },
      {
        label: 'Pending Appointments',
        value: this.pendingAppointments,
        sub: 'Waiting for Approval',
        icon: '⏳',
        color: '#f39c12'
      },
      {
        label: 'Confirmed Appointments',
        value: this.confirmedAppointments,
        sub: 'Approved Bookings',
        icon: '✅',
        color: '#3498db'
      },
      {
        label: 'Completed Appointments',
        value: this.completedAppointments,
        sub: 'Successfully Completed',
        icon: '🎉',
        color: '#27ae60'
      }
    ];
  }

  formatDate(date: any): string {
    if (!date) return '-';

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  formatPrice(price: any): string {
    if (price === null || price === undefined || price === '') {
      return '₹0';
    }

    const cleanPrice = String(price).replace(/₹/g, '').trim();

    return '₹' + cleanPrice;
  }
}
