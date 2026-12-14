
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

interface Feedback {
  _id?: string;
  name: string;
  design: string;
  rating: number;
  date: string;
  msg: string;
  img: string;
}

@Component({
  selector: 'app-user-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class UserFeedbackComponent implements OnInit {

  name = '';
  design = 'Royal Bridal 7';
  rating = 5;
  hoverRating = 0;
  message = '';
  submitted = false;

  isLoading = false;
  isSubmitting = false;
  errorMessage = '';

  designs = [
    'Royal Bridal 7',
    'Arabic 5',
    'Engagement 5',
    'Baby Shower 7',
    'Simple 2',
    'Heavy Leg 1',
    'Heavy Royal Bridal 11'
  ];

  feedbacks: Feedback[] = [];

  constructor(private api: ApiService) {}

  // =====================================
  // LOAD APPROVED FEEDBACK
  // =====================================

  ngOnInit(): void {
    this.loadFeedback();
  }

  loadFeedback(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.api.getApprovedFeedback().subscribe({

      next: (response: any) => {

        this.isLoading = false;

        const data = Array.isArray(response)
          ? response
          : response.feedbacks || [];

        this.feedbacks = data.map((item: any) => ({
          _id: item._id,
          name: item.name || '',
          design: item.design || 'General',
          rating: Number(item.rating) || 5,
          date: item.createdAt
            ? new Date(item.createdAt).toLocaleDateString('en-IN')
            : '',
          msg: item.message || item.msg || '',
          img: (item.name || 'U').charAt(0).toUpperCase()
        }));

      },

      error: (error: any) => {

        this.isLoading = false;

        console.error('Load Feedback Error:', error);

        this.errorMessage =
          'Unable to load feedback. Please try again.';

      }

    });

  }

  // =====================================
  // SET RATING
  // =====================================

  setRating(r: number): void {
    this.rating = r;
  }

  // =====================================
  // SUBMIT FEEDBACK TO DATABASE
  // =====================================

  submitFeedback(): void {

    if (!this.name.trim() || !this.message.trim()) {
      alert('Please nav ani feedback liha!');
      return;
    }

    if (this.rating < 1 || this.rating > 5) {
      alert('Please select rating!');
      return;
    }

    const feedbackData = {
      name: this.name.trim(),
      design: this.design,
      rating: this.rating,
      message: this.message.trim()
    };

    this.isSubmitting = true;

    this.api.addFeedback(feedbackData).subscribe({

      next: (response: any) => {

        this.isSubmitting = false;

        this.submitted = true;

        this.name = '';
        this.message = '';
        this.rating = 5;
        this.hoverRating = 0;
        this.design = 'Royal Bridal 7';

        this.loadFeedback();

        setTimeout(() => {
          this.submitted = false;
        }, 3000);

      },

      error: (error: any) => {

        this.isSubmitting = false;

        console.error('Submit Feedback Error:', error);

        alert(
          error.error?.message ||
          'Feedback submit zala nahi. Please try again.'
        );

      }

    });

  }

  // =====================================
  // DISPLAY STARS
  // =====================================

  getStars(r: number): string {
    return '★'.repeat(r) + '☆'.repeat(5 - r);
  }

}
