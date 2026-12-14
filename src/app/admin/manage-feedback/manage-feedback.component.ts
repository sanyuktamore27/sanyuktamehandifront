
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

interface Feedback {
  _id: string;
  name: string;
  email?: string;
  rating: number;
  message: string;
  isApproved: boolean;
  createdAt?: string;
}

@Component({
  selector: 'app-manage-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-feedback.component.html',
  styleUrl: './manage-feedback.component.css'
})
export class ManageFeedbackComponent implements OnInit {

  feedbacks: Feedback[] = [];

  search = '';
  filterStar = 'All';

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadFeedback();
  }

  // GET ALL FEEDBACK FROM DATABASE
  loadFeedback(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.api.getFeedback().subscribe({
      next: (res: any) => {
        this.feedbacks = res.feedbacks || [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Get Feedback Error:', err);
        this.errorMessage =
          err.error?.message || 'Feedback load failed';
        this.isLoading = false;
      }
    });
  }

  // TOTAL FEEDBACK
  get totalFeedback(): number {
    return this.feedbacks.length;
  }

  // AVERAGE RATING
  get avgRating(): string {
    if (this.feedbacks.length === 0) return '0.0';

    const total = this.feedbacks.reduce(
      (sum, feedback) => sum + feedback.rating, 0
    );

    return (total / this.feedbacks.length).toFixed(1);
  }

  // TOTAL 5 STAR
  get total5(): number {
    return this.feedbacks.filter(
      feedback => feedback.rating === 5
    ).length;
  }

  // APPROVED FEEDBACK
  get approvedCount(): number {
    return this.feedbacks.filter(
      feedback => feedback.isApproved
    ).length;
  }

  // PENDING / HIDDEN FEEDBACK
  get pendingCount(): number {
    return this.feedbacks.filter(
      feedback => !feedback.isApproved
    ).length;
  }

  // SEARCH AND FILTER
  get filteredList(): Feedback[] {
    return this.feedbacks.filter(feedback => {

      const searchText = (
        feedback.name +
        (feedback.email || '') +
        feedback.message
      ).toLowerCase();

      const matchSearch = searchText.includes(
        this.search.toLowerCase()
      );

      const matchStar =
        this.filterStar === 'All' ||
        feedback.rating.toString() === this.filterStar;

      return matchSearch && matchStar;
    });
  }

  // DISPLAY STARS
  stars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  // APPROVE FEEDBACK
  approve(feedback: Feedback): void {
    this.api.updateFeedbackApproval(
      feedback._id,
      true
    ).subscribe({
      next: () => {
        feedback.isApproved = true;
        this.successMessage = 'Feedback approved successfully!';
      },
      error: (err) => {
        console.error('Approve Feedback Error:', err);
        this.errorMessage =
          err.error?.message || 'Feedback approval failed';
      }
    });
  }

  // HIDE FEEDBACK
  hide(feedback: Feedback): void {
    this.api.updateFeedbackApproval(
      feedback._id,
      false
    ).subscribe({
      next: () => {
        feedback.isApproved = false;
        this.successMessage = 'Feedback hidden successfully!';
      },
      error: (err) => {
        console.error('Hide Feedback Error:', err);
        this.errorMessage =
          err.error?.message || 'Feedback hide failed';
      }
    });
  }

  // DELETE FEEDBACK
  delete(feedback: Feedback): void {
    if (!confirm(
      feedback.name + ' cha feedback permanently delete karaycha ka?'
    )) {
      return;
    }

    this.api.deleteFeedback(feedback._id).subscribe({
      next: () => {
        this.feedbacks = this.feedbacks.filter(
          item => item._id !== feedback._id
        );

        this.successMessage = 'Feedback deleted successfully!';
      },
      error: (err) => {
        console.error('Delete Feedback Error:', err);
        this.errorMessage =
          err.error?.message || 'Feedback delete failed';
      }
    });
  }
}
