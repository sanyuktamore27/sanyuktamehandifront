
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-manage-appointments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './manage-appointments.component.html',
  styleUrls: ['./manage-appointments.component.css']
})
export class ManageAppointmentsComponent implements OnInit {

  search: string = '';
  filterStatus: string = 'All';

  appointments: any[] = [];
  notifications: any[] = [];

  isLoading: boolean = true;
  showNotifications: boolean = false;

  private knownBookingIds = new Set<string>();
  private firstLoadDone: boolean = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  // UNREAD NOTIFICATION COUNT
  get unreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  // TOGGLE NOTIFICATIONS
  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
  }

  // MARK ALL NOTIFICATIONS READ
  markAllRead(): void {
    this.notifications.forEach(n => {
      n.read = true;
    });
  }

  // LOAD BOOKINGS
  loadBookings(): void {

    this.isLoading = true;

    this.api.getBookings().subscribe({

      next: (res: any) => {

        const newBookings = Array.isArray(res)
          ? res
          : (res?.bookings || []);

        if (!this.firstLoadDone) {

          newBookings.forEach((booking: any) => {

            if (booking._id) {
              this.knownBookingIds.add(booking._id);
            }

          });

          this.firstLoadDone = true;

        } else {

          newBookings.forEach((booking: any) => {

            if (
              booking._id &&
              !this.knownBookingIds.has(booking._id)
            ) {

              this.notifications.unshift({
                ...booking,
                read: false
              });

              this.knownBookingIds.add(booking._id);

            }

          });

        }

        this.appointments = newBookings;
        this.isLoading = false;

      },

      error: (err: any) => {

        console.error('Booking Load Error:', err);

        this.isLoading = false;

      }

    });

  }

  // TOTAL BOOKINGS
  get totalCount(): number {
    return this.appointments.length;
  }

  // PENDING COUNT
  get pendingCount(): number {
    return this.appointments.filter(
      a => a.status === 'Pending'
    ).length;
  }

  // CONFIRMED COUNT
  get confirmedCount(): number {
    return this.appointments.filter(
      a => a.status === 'Confirmed'
    ).length;
  }

  // COMPLETED COUNT
  get completedCount(): number {
    return this.appointments.filter(
      a => a.status === 'Completed'
    ).length;
  }

  // CANCELLED COUNT
  get cancelledCount(): number {
    return this.appointments.filter(
      a => a.status === 'Cancelled'
    ).length;
  }

  // FORMAT BOOKING PRICE
  formatPrice(price: any): string {

    if (price === null || price === undefined || price === '') {
      return '₹0';
    }

    const numericPrice = Number(
      String(price).replace(/[₹,\s]/g, '')
    );

    if (!Number.isFinite(numericPrice)) {
      return '₹0';
    }

    return '₹' + numericPrice.toLocaleString('en-IN');

  }

  // FILTER BOOKINGS
  get filteredList(): any[] {

    return this.appointments.filter(a => {

      const searchText = (
        (a.name || '') +
        (a.phone || '') +
        (a.design || '')
      ).toLowerCase();

      const matchSearch = searchText.includes(
        this.search.toLowerCase()
      );

      const matchStatus =
        this.filterStatus === 'All' ||
        a.status === this.filterStatus;

      return matchSearch && matchStatus;

    });

  }

  // UPDATE BOOKING STATUS
  updateStatus(a: any, status: string): void {

    this.api.updateBooking(a._id, status).subscribe({

      next: () => {

        a.status = status;

      },

      error: (err: any) => {

        console.error('Status Update Error:', err);

        alert('Status update failed');

      }

    });

  }

  // CONFIRM BOOKING
  confirm(a: any): void {
    this.updateStatus(a, 'Confirmed');
  }

  // COMPLETE BOOKING
  complete(a: any): void {
    this.updateStatus(a, 'Completed');
  }

  // CANCEL BOOKING
  cancel(a: any): void {
    this.updateStatus(a, 'Cancelled');
  }

  // CALL CUSTOMER
  call(a: any): void {

    if (a.phone) {
      window.open('tel:' + a.phone);
    }

  }

  // DELETE BOOKING
  delete(a: any): void {

    if (!confirm('Are you sure you want to delete this booking?')) {
      return;
    }

    this.api.deleteBooking(a._id).subscribe({

      next: () => {

        this.appointments = this.appointments.filter(
          x => x._id !== a._id
        );

      },

      error: (err: any) => {

        console.error('Delete Error:', err);

        alert('Delete failed');

      }

    });

  }

}
