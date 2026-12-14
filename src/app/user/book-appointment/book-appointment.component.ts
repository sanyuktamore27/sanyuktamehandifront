
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-book-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './book-appointment.component.html',
  styleUrls: ['./book-appointment.component.css']
})
export class BookAppointmentComponent implements OnInit {

  showSuccess = false;
  isLoading = false;
  minDate = '';
  private isBrowser = false;

  booking: any = {
    name: '',
    phone: '',
    date: '',
    time: '',
    design: 'Royal Bridal Full Hand',
    address: '',
    note: ''
  };

  designs = [
    {
      name: 'Royal Bridal Full Hand',
      price: '₹2,999',
      img: 'b.6.jpg',
      category: 'Bridal',
      value: 2999
    },
    {
      name: 'Trending Arabic',
      price: '₹999',
      img: 'a.9.jpg',
      category: 'Arabic',
      value: 999
    },
    {
      name: 'Engagement Special',
      price: '₹1,499',
      img: 'e5.jpg',
      category: 'Engagement',
      value: 1499
    },
    {
      name: 'Baby Shower Special',
      price: '₹1,299',
      img: 'bs.6.jpg',
      category: 'Baby Shower',
      value: 1299
    },
    {
      name: 'Arabic Elegant',
      price: '₹899',
      img: 'a.9.jpg',
      category: 'Arabic',
      value: 899
    }
  ];

  selectedDesignImage = '';
  selectedDesignPrice: number | null = null;
  selectedDesignCategory = '';

  homeServiceCharge = 100;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private api: ApiService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {

    this.isBrowser = isPlatformBrowser(this.platformId);

    if (this.isBrowser) {
      this.setMinDate();
      this.loadUserDetails();
    }

    this.route.queryParams.subscribe(params => {

      if (params['design']) {
        this.booking.design = params['design'];
      }

      if (params['image']) {
        this.selectedDesignImage = params['image'];
      }

      if (params['category']) {
        this.selectedDesignCategory = params['category'];
      }

      if (params['price'] !== undefined && params['price'] !== '') {
        const price = Number(params['price']);
        this.selectedDesignPrice =
          Number.isFinite(price) && price >= 0 ? price : null;
      } else {
        this.selectedDesignPrice = null;
      }

      this.setDesignDetails();
    });
  }

  setDesignDetails(): void {

    const design = this.designs.find(
      d => d.name === this.booking.design
    );

    if (design) {
      if (!this.selectedDesignImage) {
        this.selectedDesignImage = design.img;
      }

      if (!this.selectedDesignCategory) {
        this.selectedDesignCategory = design.category;
      }
    }
  }

  setMinDate(): void {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    this.minDate = `${year}-${month}-${day}`;
  }

  loadUserDetails(): void {

    try {
      const userData = window.localStorage.getItem('loggedInUser');

      if (userData) {
        const user = JSON.parse(userData);

        this.booking.name = user?.name || '';
        this.booking.phone = user?.phone || user?.mobile || '';
      }

    } catch (error) {
      console.error('Unable to load user details:', error);
    }
  }

  getImagePath(image: string): string {

    if (!image) {
      return '';
    }

    if (
      image.startsWith('http://') ||
      image.startsWith('https://') ||
      image.startsWith('/')
    ) {
      return image;
    }

    return '/' + image;
  }

  getSelectedPriceValue(): number {

    if (
      this.selectedDesignImage &&
      this.selectedDesignPrice !== null
    ) {
      return this.selectedDesignPrice;
    }

    const design = this.designs.find(
      d => d.name === this.booking.design
    );

    return design ? design.value : 0;
  }

  getPrice(): string {
    return '₹' + this.getSelectedPriceValue().toLocaleString('en-IN');
  }

  getTotal(): string {

    const total = this.getSelectedPriceValue() + this.homeServiceCharge;

    return '₹' + total.toLocaleString('en-IN');
  }

  bookNow(): void {

    if (this.isLoading) {
      return;
    }

    const name = String(this.booking.name || '').trim();
    const phone = String(this.booking.phone || '').trim();
    const date = this.booking.date;
    const time = this.booking.time;

    if (!name || !phone || !date || !time) {
      alert('Please fill Name, Phone, Date and Time.');
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (this.minDate && date < this.minDate) {
      alert('Please select today or a future date.');
      return;
    }

    this.setDesignDetails();

    const bookingData = {

      name: name,
      phone: phone,
      design: this.booking.design,

      category: this.selectedDesignCategory || 'Mehndi Design',

      img: this.selectedDesignImage || '',

      date: date,
      time: time,
      price: this.getTotal(),
      address: this.booking.address,
      note: this.booking.note
    };

    this.isLoading = true;

    this.api.addBooking(bookingData).subscribe({

      next: (res: any) => {

        if (this.isBrowser) {
          try {
            const old = JSON.parse(
              window.localStorage.getItem('myBookings') || '[]'
            );

            old.push({
              ...bookingData,
              status: 'Pending'
            });

            window.localStorage.setItem(
              'myBookings',
              JSON.stringify(old)
            );

          } catch (error) {
            console.error('Local booking storage error:', error);
          }
        }

        this.isLoading = false;
        this.showSuccess = true;

        setTimeout(() => {
          this.router.navigate(['/user/my-previous-orders']);
        }, 1500);

      },

      error: (err: any) => {

        this.isLoading = false;

        console.error('Booking Error:', err);

        alert(
          err.error?.message ||
          'Booking failed. Please try again.'
        );

      }

    });
  }
}
