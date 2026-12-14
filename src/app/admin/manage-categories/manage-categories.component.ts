
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

interface Category {
  _id: string;
  name: string;
  code: string;
  description: string;
  image?: string;
  images?: string[];
  designPrices?: number[];
  isActive: boolean;
  createdAt?: string;
}

@Component({
  selector: 'app-manage-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-categories.component.html',
  styleUrl: './manage-categories.component.css'
})
export class ManageCategoriesComponent implements OnInit {

  search = '';
  showAdd = false;
  loading = false;

  errorMessage = '';
  successMessage = '';

  categories: Category[] = [];

  // CATEGORY FORM
  newName = '';
  newCode = '';
  newDesc = '';
  newImage = '';
  newImages = '';

  // DESIGN PRICES
  price1: number | null = null;
  price2: number | null = null;
  price3: number | null = null;
  price4: number | null = null;
  price5: number | null = null;
  price6: number | null = null;
  price7: number | null = null;
  price8: number | null = null;
  price9: number | null = null;

  editingId: string | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  // GET ALL CATEGORIES
  loadCategories(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api.getCategories().subscribe({
      next: (response: any) => {
        this.categories = response.categories || [];
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;

        this.errorMessage =
          error.error?.message || 'Categories load झाल्या नाहीत.';

        console.error('Load Categories Error:', error);
      }
    });
  }

  // SEARCH CATEGORY
  get filteredList(): Category[] {
    return this.categories.filter(category => {

      const searchText =
        (
          category.name + ' ' +
          category.code + ' ' +
          category.description
        ).toLowerCase();

      return searchText.includes(this.search.toLowerCase());
    });
  }

  // CONVERT IMAGE PATHS INTO ARRAY
  getImageArray(): string[] {
    return this.newImages
      .split('\n')
      .map(path => path.trim())
      .filter(path => path.length > 0);
  }

  // GET 9 DESIGN PRICES
  getPriceArray(): number[] {
    return [
      this.price1,
      this.price2,
      this.price3,
      this.price4,
      this.price5,
      this.price6,
      this.price7,
      this.price8,
      this.price9
    ].map(price => Number(price));
  }

  // VALIDATE IMAGES AND PRICES
  validateDesignData(): boolean {

    const images = this.getImageArray();

    const prices = [
      this.price1,
      this.price2,
      this.price3,
      this.price4,
      this.price5,
      this.price6,
      this.price7,
      this.price8,
      this.price9
    ];

    if (images.length !== 9) {
      alert('प्रत्येक Category मध्ये 9 Design Images टाका.');
      return false;
    }

    if (
      prices.some(price =>
        price === null ||
        price === undefined ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0
      )
    ) {
      alert('सर्व 9 Designs च्या किंमती भरा.');
      return false;
    }

    return true;
  }

  // OPEN ADD FORM
  openAddForm(): void {
    this.resetForm();
    this.showAdd = true;
  }

  // ADD CATEGORY
  addCategory(): void {

    if (!this.newName.trim() || !this.newCode.trim()) {
      alert('Category Name आणि Code टाका!');
      return;
    }

    if (!this.validateDesignData()) {
      return;
    }

    const data = {
      name: this.newName.trim(),
      code: this.newCode.trim().toLowerCase(),
      description: this.newDesc.trim(),
      image: this.newImage.trim(),
      images: this.getImageArray(),
      designPrices: this.getPriceArray()
    };

    this.api.addCategory(data).subscribe({

      next: (response: any) => {

        this.successMessage =
          response.message || 'Category added successfully!';

        this.resetForm();
        this.showAdd = false;

        this.loadCategories();
      },

      error: (error) => {

        alert(error.error?.message || 'Category add झाली नाही.');

        console.error('Add Category Error:', error);
      }
    });
  }

  // EDIT CATEGORY
  editCategory(category: Category): void {

    this.editingId = category._id;

    this.newName = category.name;
    this.newCode = category.code;
    this.newDesc = category.description || '';
    this.newImage = category.image || '';

    this.newImages = (category.images || []).join('\n');

    const prices = category.designPrices || [];

    this.price1 = prices[0] ?? null;
    this.price2 = prices[1] ?? null;
    this.price3 = prices[2] ?? null;
    this.price4 = prices[3] ?? null;
    this.price5 = prices[4] ?? null;
    this.price6 = prices[5] ?? null;
    this.price7 = prices[6] ?? null;
    this.price8 = prices[7] ?? null;
    this.price9 = prices[8] ?? null;

    this.showAdd = true;
  }

  // UPDATE CATEGORY
  updateCategory(): void {

    if (!this.editingId) {
      return;
    }

    if (!this.newName.trim() || !this.newCode.trim()) {
      alert('Category Name आणि Code टाका!');
      return;
    }

    if (!this.validateDesignData()) {
      return;
    }

    const data = {
      name: this.newName.trim(),
      code: this.newCode.trim().toLowerCase(),
      description: this.newDesc.trim(),
      image: this.newImage.trim(),
      images: this.getImageArray(),
      designPrices: this.getPriceArray()
    };

    this.api.updateCategory(this.editingId, data).subscribe({

      next: (response: any) => {

        this.successMessage =
          response.message || 'Category updated successfully!';

        this.resetForm();
        this.showAdd = false;

        this.loadCategories();
      },

      error: (error) => {

        alert(error.error?.message || 'Category update झाली नाही.');

        console.error('Update Category Error:', error);
      }
    });
  }

  // ACTIVE / INACTIVE
  toggle(category: Category): void {

    const newStatus = !category.isActive;

    this.api.updateCategory(category._id, {
      isActive: newStatus
    }).subscribe({

      next: (response: any) => {

        this.successMessage =
          response.message || 'Category status updated!';

        this.loadCategories();
      },

      error: (error) => {

        alert(error.error?.message || 'Status update failed.');

        console.error('Category Status Error:', error);
      }
    });
  }

  // DELETE CATEGORY
  delete(category: Category): void {

    if (!confirm(category.name + ' delete करायची का?')) {
      return;
    }

    this.api.deleteCategory(category._id).subscribe({

      next: (response: any) => {

        this.successMessage =
          response.message || 'Category deleted successfully!';

        this.loadCategories();
      },

      error: (error) => {

        alert(error.error?.message || 'Category delete झाली नाही.');

        console.error('Delete Category Error:', error);
      }
    });
  }

  // RESET FORM
  resetForm(): void {

    this.newName = '';
    this.newCode = '';
    this.newDesc = '';
    this.newImage = '';
    this.newImages = '';

    this.price1 = null;
    this.price2 = null;
    this.price3 = null;
    this.price4 = null;
    this.price5 = null;
    this.price6 = null;
    this.price7 = null;
    this.price8 = null;
    this.price9 = null;

    this.editingId = null;
  }

  // CLOSE FORM
  closeForm(): void {

    this.showAdd = false;
    this.resetForm();
  }

}
