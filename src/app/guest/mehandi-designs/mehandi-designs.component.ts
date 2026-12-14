
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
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
}

interface Design {
  name: string;
  category: string;
  categoryCode: string;
  img: string;
  price: number;
  likes?: string;
}

@Component({
  selector: 'app-mehandi-designs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './mehandi-designs.component.html',
  styleUrls: ['./mehandi-designs.component.css']
})
export class MehandiDesignsComponent implements OnInit {

  selected = 'All';
  filters: string[] = [];

  categories: Category[] = [];
  designs: Design[] = [];

  loading = false;
  errorMessage = '';

  // DESIGN POPUP
  selectedDesign: Design | null = null;

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.loadCategories();

    this.route.queryParams.subscribe(params => {

      if (params['category']) {
        this.selected = params['category'];
      } else {
        this.selected = 'All';
      }

    });

  }

  // LOAD CATEGORIES
  loadCategories(): void {

    this.loading = true;
    this.errorMessage = '';

    this.api.getCategories().subscribe({

      next: (response: any) => {

        this.categories = (response.categories || [])
          .filter((category: Category) => category.isActive);

        this.filters = [
          'All',
          ...this.categories.map(category => category.name)
        ];

        this.designs = [];

        this.categories.forEach(category => {

          const images = category.images || [];
          const prices = category.designPrices || [];

          images.forEach((image, index) => {

            this.designs.push({

              name: category.name + ' Design ' + (index + 1),

              category: category.name,

              categoryCode: category.code,

              img: image,

              // PRICE FROM MONGODB
              price: Number(prices[index] ?? 0)

            });

          });

        });

        this.loading = false;

      },

      error: (error) => {

        this.loading = false;

        this.errorMessage = 'Mehndi Designs load झाले नाहीत.';

        console.error('Design Loading Error:', error);

      }

    });

  }

  // FILTER DESIGNS
  get filtered(): Design[] {

    if (this.selected === 'All') {
      return this.designs;
    }

    return this.designs.filter(
      design =>
        design.category === this.selected ||
        design.categoryCode === this.selected
    );

  }

  // GET CATEGORY CODE
  getCategoryCode(categoryName: string): string {

    const category = this.categories.find(
      category => category.name === categoryName
    );

    return category?.code || '';

  }

  // SET FILTER
  setFilter(filter: string): void {

    this.selected = filter;

  }

  // CATEGORY COUNT
  getCount(category: string): number {

    if (category === 'All') {
      return this.designs.length;
    }

    return this.designs.filter(
      design =>
        design.category === category ||
        design.categoryCode === category
    ).length;

  }

  // OPEN DESIGN POPUP
  openDesign(design: Design): void {

    this.selectedDesign = design;

  }

  // CLOSE DESIGN POPUP
  closeDesign(): void {

    this.selectedDesign = null;

  }

  // BOOK SELECTED DESIGN
  bookSelectedDesign(): void {

    if (!this.selectedDesign) {
      return;
    }

    this.router.navigate(
      ['/user/book-appointment'],
      {
        queryParams: {
          design: this.selectedDesign.name,
          image: this.selectedDesign.img,
          price: this.selectedDesign.price,
          category: this.selectedDesign.category
        }
      }
    );

    this.closeDesign();

  }

}
