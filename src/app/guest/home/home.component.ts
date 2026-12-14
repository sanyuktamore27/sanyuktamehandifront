
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

interface Category {
  _id: string;
  name: string;
  code: string;
  description: string;
  image?: string;
  images?: string[];
  isActive: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  categories: Category[] = [];
  loading = false;
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  // LOAD ACTIVE CATEGORIES
  loadCategories(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api.getCategories().subscribe({
      next: (response: any) => {
        this.categories = (response.categories || [])
          .filter((category: Category) => category.isActive);

        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Categories load झाल्या नाहीत.';
        console.error('Home Categories Error:', error);
      }
    });
  }

  // CATEGORY IMAGE
  getCategoryImage(category: Category): string {
    return category.image || category.images?.[0] || '';
  }

}
