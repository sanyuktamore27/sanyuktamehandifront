import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-select-designs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './select-designs.component.html',
  styleUrls: ['./select-designs.component.css']
})
export class SelectDesignsComponent {
  categories = ['All', 'Bridal', 'Arabic', 'Baby Shower', 'Engagement', 'Simple'];
  selectedCategory = 'All';
  filteredDesigns: any[] = [];

  designs = [
    { name: 'Royal Bridal 1', category: 'Bridal', price: 5000, likes: '12k', img: 'b.1.jpg' },
    { name: 'Royal Bridal 2', category: 'Bridal', price: 5500, likes: '10k', img: 'b.2.jpg' },
    { name: 'Royal Bridal 3', category: 'Bridal', price: 6000, likes: '14k', img: 'b.3.jpg' },
    { name: 'Royal Bridal 4', category: 'Bridal', price: 5000, likes: '9k', img: 'b.4.jpg' },
    { name: 'Royal Bridal 5', category: 'Bridal', price: 6500, likes: '11k', img: 'b.5.jpg' },
    { name: 'Royal Bridal 6', category: 'Bridal', price: 4500, likes: '8k', img: 'b.6.jpg' },
    { name: 'Royal Bridal 7', category: 'Bridal', price: 7000, likes: '15k', img: 'b.7.jpg' },
    { name: 'Royal Bridal 8', category: 'Bridal', price: 5200, likes: '9.5k', img: 'b.8.jpg' },
    { name: 'Royal Bridal 9', category: 'Bridal', price: 5800, likes: '13k', img: 'b.9.jpg' },

    { name: 'Arabic 1', category: 'Arabic', price: 1500, likes: '8.5k', img: 'a.1.jpg' },
    { name: 'Arabic 2', category: 'Arabic', price: 1200, likes: '7k', img: 'a.2.jpg' },
    { name: 'Arabic 3', category: 'Arabic', price: 1800, likes: '9k', img: 'a.3.jpg' },
    { name: 'Arabic 4', category: 'Arabic', price: 1300, likes: '6k', img: 'a.4.jpg' },
    { name: 'Arabic 5', category: 'Arabic', price: 1600, likes: '10k', img: 'a.5.jpg' },
    { name: 'Arabic 6', category: 'Arabic', price: 1100, likes: '5k', img: 'a.6.jpg' },
    { name: 'Arabic 7', category: 'Arabic', price: 1400, likes: '7.5k', img: 'a.7.jpg' },
    { name: 'Arabic 8', category: 'Arabic', price: 1700, likes: '8k', img: 'a.8.jpg' },
    { name: 'Arabic 9', category: 'Arabic', price: 1900, likes: '11k', img: 'a.9.jpg' },

    { name: 'Baby Shower 1', category: 'Baby Shower', price: 1999, likes: '9k', img: 'bs.1.jpg' },
    { name: 'Baby Shower 2', category: 'Baby Shower', price: 1499, likes: '6.5k', img: 'bs.2.jpg' },
    { name: 'Baby Shower 3', category: 'Baby Shower', price: 2200, likes: '7.5k', img: 'bs.3.jpg' },
    { name: 'Baby Shower 4', category: 'Baby Shower', price: 1800, likes: '5k', img: 'bs.4.jpg' },
    { name: 'Baby Shower 5', category: 'Baby Shower', price: 2500, likes: '8k', img: 'bs.5.jpg' },
    { name: 'Baby Shower 6', category: 'Baby Shower', price: 1600, likes: '4k', img: 'bs.6.jpg' },
    { name: 'Baby Shower 7', category: 'Baby Shower', price: 2100, likes: '9.5k', img: 'bs.7.jpg' },
    { name: 'Baby Shower 8', category: 'Baby Shower', price: 1900, likes: '6k', img: 'bs.8.jpg' },
    { name: 'Baby Shower 9', category: 'Baby Shower', price: 2300, likes: '7k', img: 'bs.9.jpg' },

    { name: 'Engagement 1', category: 'Engagement', price: 2500, likes: '11k', img: 'e1.jpg' },
    { name: 'Engagement 2', category: 'Engagement', price: 1800, likes: '10k', img: 'e2.jpg' },
    { name: 'Engagement 3', category: 'Engagement', price: 2200, likes: '9k', img: 'e3.jpg' },
    { name: 'Engagement 4', category: 'Engagement', price: 2000, likes: '8k', img: 'e4.jpg' },
    { name: 'Engagement 5', category: 'Engagement', price: 2800, likes: '12k', img: 'e5.jpg' },
    { name: 'Engagement 6', category: 'Engagement', price: 1700, likes: '6k', img: 'e6.jpg' },
    { name: 'Engagement 7', category: 'Engagement', price: 2400, likes: '9k', img: 'e7.jpg' },
    { name: 'Engagement 8', category: 'Engagement', price: 2100, likes: '7k', img: 'e8.jpg' },
    { name: 'Engagement 9', category: 'Engagement', price: 2600, likes: '10.5k', img: 'e9.jpg' },

    { name: 'Simple 1', category: 'Simple', price: 999, likes: '15k', img: 's1.jpg' },
    { name: 'Simple 2', category: 'Simple', price: 799, likes: '18k', img: 's2.jpg' },
    { name: 'Simple 3', category: 'Simple', price: 899, likes: '13k', img: 's3.jpg' },
    { name: 'Simple 4', category: 'Simple', price: 699, likes: '12k', img: 's4.jpg' },
    { name: 'Simple 5', category: 'Simple', price: 1099, likes: '14k', img: 's5.jpg' },
    { name: 'Simple 6', category: 'Simple', price: 599, likes: '16k', img: 's6.jpg' },
    { name: 'Simple 7', category: 'Simple', price: 899, likes: '11k', img: 's7.jpg' },
    { name: 'Simple 8', category: 'Simple', price: 999, likes: '10k', img: 's8.jpg' },
    { name: 'Simple 9', category: 'Simple', price: 1299, likes: '17k', img: 's9.jpg' },
  ];

  constructor(private router: Router) {
    this.filteredDesigns = this.designs;
  }

  selectCategory(c: string) {
    this.selectedCategory = c;
    if (c === 'All') {
      this.filteredDesigns = this.designs;
    } else {
      this.filteredDesigns = this.designs.filter(d => d.category === c);
    }
  }

  bookDesign(d: any) {
    localStorage.setItem('selectedDesign', d.name);
    this.router.navigate(['/user/book-appointment']);
  }
}