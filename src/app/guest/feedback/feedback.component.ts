
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

interface Feedback {
  _id?: string;
  name: string;
  email?: string;
  rating: number;
  message: string;
  isApproved?: boolean;
  createdAt?: string;
}

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent implements OnInit {

  rating = 5;
  hoverRating = 0;

  loading = false;
  saving = false;
  submitted = false;

  errorMessage = '';
  successMessage = '';

  formData = {
    name: '',
    email: '',
    message: ''
  };

  reviews: Feedback[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadFeedback();
  }

  // SET STAR RATING
  setRating(value: number): void {
    this.rating = value;
  }

  // LOAD APPROVED FEEDBACK
  loadFeedback(): void {
    this.loading = true;

    this.api.getApprovedFeedback().subscribe({
      next: (res: any) => {
        this.reviews = res.feedbacks || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Feedback Loading Error:', error);
        this.errorMessage =
          error.error?.message || 'Feedback loading failed';
        this.loading = false;
      }
    });
  }

  // SUBMIT FEEDBACK
  submitFeedback(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (!this.formData.name.trim()) {
      this.errorMessage = 'Please enter your name.';
      return;
    }

    if (!this.formData.message.trim()) {
      this.errorMessage = 'Please write your feedback.';
      return;
    }

    const data = {
      name: this.formData.name.trim(),
      email: this.formData.email.trim(),
      rating: this.rating,
      message: this.formData.message.trim()
    };

    this.saving = true;

    this.api.addFeedback(data).subscribe({
      next: (res: any) => {

        this.submitted = true;
        this.successMessage =
          res.message || 'Thank you! Feedback submitted successfully.';

        this.formData = {
          name: '',
          email: '',
          message: ''
        };

        this.rating = 5;
        this.hoverRating = 0;

        this.saving = false;

        // REFRESH APPROVED FEEDBACK
        this.loadFeedback();
      },

      error: (error) => {
        console.error('Feedback Submit Error:', error);

        this.errorMessage =
          error.error?.message || 'Feedback not submitted';

        this.saving = false;
      }
    });
  }
}
