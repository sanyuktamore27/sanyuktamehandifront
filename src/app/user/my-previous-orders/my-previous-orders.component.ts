
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-my-previous-orders',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-previous-orders.component.html',
  styleUrls: ['./my-previous-orders.component.css']
})
export class MyPreviousOrdersComponent implements OnInit {

  orders: any[] = [];

  loading: boolean = true;
  errorMessage: string = '';

  constructor(
    private router: Router,
    private api: ApiService
  ) {}

  ngOnInit(): void {
    this.loadMyOrders();
  }

  // =====================================
  // LOAD USER'S PREVIOUS ORDERS
  // =====================================

  loadMyOrders(): void {

    this.loading = true;
    this.errorMessage = '';

    this.api.getMyOrders().subscribe({

      next: (response: any) => {

        if (response && response.success) {

          this.orders = (response.bookings || []).map(
            (booking: any) => ({

              ...booking,

              design: booking.design || 'Mehndi Design',

              category: booking.category || 'Mehndi Design',

              price: booking.price || 0,

              date: booking.date || '',

              img: booking.img || '/assets/no-image.png'

            })
          );

        } else {

          this.orders = [];

        }

        this.loading = false;

      },

      error: (error: any) => {

        console.error('My Previous Orders Error:', error);

        this.orders = [];

        this.loading = false;

        if (error.status === 401) {

          this.errorMessage =
            'Please login to view your previous orders.';

        } else {

          this.errorMessage =
            'Unable to load previous orders. Please try again.';

        }

      }

    });

  }

  // =====================================
  // BOOK AGAIN
  // =====================================

  bookAgain(order: any): void {

    if (!order || !order.design) {
      return;
    }

    localStorage.setItem(
      'selectedDesign',
      order.design
    );

    this.router.navigate([
      '/user/book-appointment'
    ]);

  }

}
