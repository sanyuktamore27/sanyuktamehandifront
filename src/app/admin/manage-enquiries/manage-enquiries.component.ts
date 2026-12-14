
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

interface Enquiry {
  _id?: string;
  name: string;
  phone: string;
  msg: string;
  design: string;
  date: string;
  status: 'New' | 'Replied' | 'Closed';
}

@Component({
  selector: 'app-manage-enquiries',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './manage-enquiries.component.html',
  styleUrl: './manage-enquiries.component.css'
})
export class ManageEnquiriesComponent implements OnInit {

  search = '';
  filterStatus = 'All';

  enquiries: Enquiry[] = [];

  isLoading = false;
  errorMessage = '';
  actionLoadingId = '';

  constructor(private api: ApiService) {}

  // =====================================
  // LOAD ENQUIRIES
  // =====================================

  ngOnInit(): void {
    this.loadEnquiries();
  }

  loadEnquiries(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.api.getEnquiries().subscribe({

      next: (response: any) => {

        this.isLoading = false;

        const data = Array.isArray(response)
          ? response
          : response.enquiries || [];

        this.enquiries = data.map((item: any) => ({
          _id: item._id,
          name: item.name || '',
          phone: item.phone || '',
          msg: item.message || item.msg || '',
          design: item.service || item.design || 'General Enquiry',
          date: item.createdAt
            ? new Date(item.createdAt).toLocaleDateString('en-IN')
            : '',
          status: ['New', 'Replied', 'Closed'].includes(item.status)
            ? item.status
            : 'New'
        }));

      },

      error: (error: any) => {

        this.isLoading = false;

        console.error('Load Enquiries Error:', error);

        this.errorMessage =
          error.error?.message ||
          'Unable to load enquiries. Please try again.';

      }

    });

  }

  // =====================================
  // UPDATE STATUS IN DATABASE
  // =====================================

  updateStatus(e: Enquiry, newStatus: 'New' | 'Replied' | 'Closed'): void {

    if (!e._id) {
      alert('Enquiry ID not found!');
      return;
    }

    const previousStatus = e.status;

    if (previousStatus === newStatus) {
      return;
    }

    this.actionLoadingId = e._id;

    this.api.updateEnquiryStatus(e._id, newStatus).subscribe({

      next: () => {

        e.status = newStatus;
        this.actionLoadingId = '';

      },

      error: (error: any) => {

        this.actionLoadingId = '';

        console.error('Update Enquiry Status Error:', error);

        alert(
          error.error?.message ||
          'Unable to update enquiry status. Please try again.'
        );

      }

    });

  }

  // =====================================
  // NEW COUNT
  // =====================================

  get newCount(): number {
    return this.enquiries.filter(e => e.status === 'New').length;
  }

  // =====================================
  // REPLIED COUNT
  // =====================================

  get repliedCount(): number {
    return this.enquiries.filter(e => e.status === 'Replied').length;
  }

  // =====================================
  // CLOSED COUNT
  // =====================================

  get closedCount(): number {
    return this.enquiries.filter(e => e.status === 'Closed').length;
  }

  // =====================================
  // FILTER ENQUIRIES
  // =====================================

  get filteredList(): Enquiry[] {

    return this.enquiries.filter(e => {

      const searchText = (
        e.name + ' ' +
        e.phone + ' ' +
        e.msg + ' ' +
        e.design
      ).toLowerCase();

      const matchesSearch = searchText.includes(
        this.search.toLowerCase().trim()
      );

      const matchesStatus =
        this.filterStatus === 'All' ||
        e.status === this.filterStatus;

      return matchesSearch && matchesStatus;

    });

  }

  // =====================================
  // WHATSAPP REPLY
  // =====================================

  reply(e: Enquiry): void {

    const cleanPhone = e.phone.replace(/\D/g, '');

    const whatsappNumber = cleanPhone.startsWith('91')
      ? cleanPhone
      : '91' + cleanPhone;

    const message =
      `Namaste ${e.name}! Tumchi enquiry baddal bolaycha hota - Sanyukta Mehandi Atelier.`;

    const whatsappUrl =
      'https://wa.me/' +
      whatsappNumber +
      '?text=' +
      encodeURIComponent(message);

    const whatsappWindow = window.open(
      whatsappUrl,
      '_blank',
      'noopener,noreferrer'
    );

    if (whatsappWindow) {
      this.updateStatus(e, 'Replied');
    } else {
      alert('WhatsApp open zala nahi. Browser popup setting check kara.');
    }

  }

  // =====================================
  // DIRECT CALL
  // =====================================

  call(e: Enquiry): void {

    window.location.href = 'tel:' + e.phone;

  }

  // =====================================
  // CLOSE ENQUIRY
  // =====================================

  close(e: Enquiry): void {

    if (confirm(e.name + ' chi enquiry close karaychi ka?')) {
      this.updateStatus(e, 'Closed');
    }

  }

  // =====================================
  // REOPEN ENQUIRY
  // =====================================

  reopen(e: Enquiry): void {

    this.updateStatus(e, 'New');

  }

  // =====================================
  // DELETE ENQUIRY FROM DATABASE
  // =====================================

  delete(e: Enquiry): void {

    if (!e._id) {
      alert('Enquiry ID not found!');
      return;
    }

    if (!confirm(e.name + ' chi enquiry permanently delete karaychi ka?')) {
      return;
    }

    this.actionLoadingId = e._id;

    this.api.deleteEnquiry(e._id).subscribe({

      next: () => {

        this.enquiries = this.enquiries.filter(
          x => x._id !== e._id
        );

        this.actionLoadingId = '';

        alert('Enquiry deleted successfully!');

      },

      error: (error: any) => {

        this.actionLoadingId = '';

        console.error('Delete Enquiry Error:', error);

        alert(
          error.error?.message ||
          'Unable to delete enquiry. Please try again.'
        );

      }

    });

  }

  // =====================================
  // CLEAR SEARCH
  // =====================================

  clearSearch(): void {

    this.search = '';
    this.filterStatus = 'All';

  }

}
