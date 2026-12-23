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
  likes?: any;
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
  selectedDesign: Design | null = null;

  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadDesigns();
    this.route.queryParams.subscribe(params => {
      this.selected = params['category'] ? params['category'] : 'All';
    });
  }

  loadCategories(): void {
    this.api.getCategories().subscribe({
      next: (response: any) => {
        this.categories = (response.categories || [])
          .filter((category: Category) => category.isActive);
        this.filters = ['All', ...this.categories.map(c => c.name)];
        this.mapDesignCategoryCodes();
      },
      error: (error) => {
        this.errorMessage = 'Mehndi Designs load झाले नाहीत.';
        console.error('Design Loading Error:', error);
      }
    });
  }

  // DESIGNS API MADHUN GHENE - HECH NAVIN AHE
  loadDesigns(): void {
    this.loading = true;
    this.api.getDesigns().subscribe({
      next: (response: any) => {
        const list = response.designs || response || [];
        this.designs = list.map((d: any) => ({
          name: d.name || '',
          category: d.cat || d.category || '',
          categoryCode: '',
          img: d.img || d.image || '',
          price: Number(d.price ?? 0),
          likes: d.likes ?? 0
        }));
        this.mapDesignCategoryCodes();
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Mehndi Designs load झाले नाहीत.';
        console.error('Design Loading Error:', error);
      }
    });
  }

  mapDesignCategoryCodes(): void {
    if (!this.categories.length || !this.designs.length) return;
    this.designs.forEach(d => {
      const cat = this.categories.find(c => c.name === d.category);
      if (cat) d.categoryCode = cat.code;
    });
  }

  get filtered(): Design[] {
    if (this.selected === 'All') return this.designs;
    return this.designs.filter(d =>
      d.category === this.selected || d.categoryCode === this.selected
    );
  }

  getCategoryCode(categoryName: string): string {
    const category = this.categories.find(c => c.name === categoryName);
    return category?.code || '';
  }

  setFilter(filter: string): void {
    this.selected = filter;
  }

  getCount(category: string): number {
    if (category === 'All') return this.designs.length;
    return this.designs.filter(d =>
      d.category === category || d.categoryCode === category
    ).length;
  }

  openDesign(design: Design): void {
    this.selectedDesign = design;
  }

  closeDesign(): void {
    this.selectedDesign = null;
  }

  bookSelectedDesign(): void {
    if (!this.selectedDesign) return;
    this.router.navigate(['/user/book-appointment'], {
      queryParams: {
        design: this.selectedDesign.name,
        image: this.selectedDesign.img,
        price: this.selectedDesign.price,
        category: this.selectedDesign.category
      }
    });
    this.closeDesign();
  }
}