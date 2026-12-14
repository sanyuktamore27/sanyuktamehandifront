
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent {

  name = '';
  phone = '';
  service = 'Bridal Mehndi';
  message = '';

  sent = false;
  isLoading = false;

  services = [
    'Bridal Mehndi',
    'Arabic Mehndi',
    'Engagement Mehndi',
    'Baby Shower Mehndi',
    'Simple Mehndi',
    'Leg Mehndi'
  ];

  constructor(private api: ApiService) {}

  // =====================================
  // SEND ENQUIRY
  // =====================================

  sendMessage(): void {

    if (this.isLoading) {
      return;
    }

    if (!this.name.trim() || !this.phone.trim() || !this.message.trim()) {
      alert('Please enter Name, Phone and Message!');
      return;
    }

    const cleanPhone = this.phone.replace(/\s/g, '');

    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      alert('Please enter a valid 10 digit mobile number!');
      return;
    }

    const enquiryData = {
      name: this.name.trim(),
      phone: cleanPhone,
      service: this.service,
      message: this.message.trim()
    };

    this.isLoading = true;
    this.sent = false;

    this.api.addEnquiry(enquiryData).subscribe({

      next: (response: any) => {

        this.isLoading = false;

        if (response.success) {

          this.sent = true;

          this.name = '';
          this.phone = '';
          this.service = 'Bridal Mehndi';
          this.message = '';

          alert('Thank You! Your enquiry has been submitted successfully.');

          setTimeout(() => {
            this.sent = false;
          }, 4000);

        } else {

          alert(response.message || 'Enquiry submission failed!');

        }

      },

      error: (error: any) => {

        this.isLoading = false;

        console.error('Enquiry Error:', error);

        alert(
          error.error?.message ||
          'Unable to submit enquiry. Please try again.'
        );

      }

    });

  }

  // =====================================
  // CALL NOW
  // =====================================

  callNow(): void {

    window.location.href = 'tel:+919579172383';

  }

  // =====================================
  // WHATSAPP
  // =====================================

  openWhatsApp(): void {

    const message = encodeURIComponent(
      'Hi! Mala Mehndi book karaychi ahe.'
    );

    window.open(
      `https://wa.me/919579172383?text=${message}`,
      '_blank'
    );

  }

}
