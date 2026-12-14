
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

interface PricingPlan {
  name: string;
  price: string;
  oldPrice: string;
  desc: string;
  features: string[];
  color: string;
  popular: boolean;
  active: boolean;
}

@Component({
  selector: 'app-manage-pricing',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './manage-pricing.component.html',
  styleUrl: './manage-pricing.component.css'
})
export class ManagePricingComponent {

  showAdd = false;
  isUpdatingPrices = false;

  newName = '';
  newPrice = '';
  newOldPrice = '';
  newDesc = '';

  constructor(private api: ApiService) {}

  // DESIGN WISE PRICES
  designPrices = [
    4000,
    3000,
    3500,
    4500,
    5000,
    5500,
    3000,
    4000,
    4000
  ];

  plans: PricingPlan[] = [
    {
      name: 'Simple Floral',
      price: '₹800',
      oldPrice: '₹1,000',
      desc: 'Simple floral design, 1 hand, 30 min',
      features: ['1 Hand Design', '30 Min Time', 'Simple Floral', 'Free Touch-up'],
      color: '#27ae60',
      popular: false,
      active: true
    },
    {
      name: 'Arabic Design',
      price: '₹1,500',
      oldPrice: '₹2,000',
      desc: 'Modern arabic stylish design, both hands',
      features: ['Both Hands', '1 Hour Time', 'Arabic Style', 'Home Service'],
      color: '#8e44ad',
      popular: false,
      active: true
    },
    {
      name: 'Engagement Special',
      price: '₹3,500',
      oldPrice: '₹4,500',
      desc: 'Engagement sathi royal premium design',
      features: ['Full Hand + Leg', '2-3 Hours', 'Royal Design', 'Free Touch-up'],
      color: '#e67e22',
      popular: false,
      active: true
    },
    {
      name: 'Bridal Mehandi',
      price: '₹5,000',
      oldPrice: '₹7,000',
      desc: 'Full bridal package, dulhan special',
      features: ['Full Hand + Full Leg', '4-5 Hours', 'Bridal Special', 'Home Service', 'Free Touch-up'],
      color: '#ff3b5c',
      popular: true,
      active: true
    },
    {
      name: 'Baby Shower',
      price: '₹1,200',
      oldPrice: '₹1,500',
      desc: 'Baby shower sathi cute design',
      features: ['1 Hand Design', '45 Min Time', 'Cute Design', 'Group Discount'],
      color: '#3498db',
      popular: false,
      active: true
    },
    {
      name: 'Festive Special',
      price: '₹2,000',
      oldPrice: '₹2,500',
      desc: 'Diwali / Eid / Festival special offer',
      features: ['Both Hands', '1.5 Hour', 'Festive Design', 'Group Offer'],
      color: '#f39c12',
      popular: false,
      active: false
    }
  ];

  get activeCount(): number {
    return this.plans.filter(p => p.active).length;
  }

  get inactiveCount(): number {
    return this.plans.filter(p => !p.active).length;
  }

  get popularCount(): number {
    return this.plans.filter(p => p.popular).length;
  }

  // UPDATE ALL 45 DESIGN PRICES
  updateAllDesignPrices(): void {

    if (this.isUpdatingPrices) {
      return;
    }

    const confirmed = confirm(
      'Saglya 5 categories madhil 45 designs che prices update karayche ka?\n\n' +
      'Design 1: ₹4000\n' +
      'Design 2: ₹3000\n' +
      'Design 3: ₹3500\n' +
      'Design 4: ₹4500\n' +
      'Design 5: ₹5000\n' +
      'Design 6: ₹5500\n' +
      'Design 7: ₹3000\n' +
      'Design 8: ₹4000\n' +
      'Design 9: ₹4000'
    );

    if (!confirmed) {
      return;
    }

    this.isUpdatingPrices = true;

    this.api.updateAllDesignPrices().subscribe({

      next: (res: any) => {

        this.isUpdatingPrices = false;

        alert(
          'Design prices successfully update zale! 🎉\n\n' +
          'Total Updated: ' + res.totalUpdated + '\n\n' +
          'Ata Manage Designs madhye prices check kara.'
        );

      },

      error: (error: any) => {

        console.error('Bulk Price Update Error:', error);

        this.isUpdatingPrices = false;

        alert(
          error.error?.message ||
          'Prices update zale nahit! Admin login ani backend check kara.'
        );

      }

    });
  }

  addPlan(): void {

    if (!this.newName.trim() || !this.newPrice.trim()) {
      alert('Plan Name ani Price taka!');
      return;
    }

    const newPlan: PricingPlan = {
      name: this.newName.trim(),
      price: this.formatPrice(this.newPrice),
      oldPrice: this.newOldPrice.trim()
        ? this.formatPrice(this.newOldPrice)
        : this.formatPrice(this.newPrice),
      desc: this.newDesc.trim() || 'New pricing plan',
      features: ['New Feature'],
      color: '#ff3b5c',
      popular: false,
      active: true
    };

    this.plans.push(newPlan);

    this.resetForm();

    alert('New Pricing Plan Successfully Added!');
  }

  formatPrice(value: string): string {
    const price = value.trim();
    return price.startsWith('₹') ? price : '₹' + price;
  }

  resetForm(): void {
    this.newName = '';
    this.newPrice = '';
    this.newOldPrice = '';
    this.newDesc = '';
    this.showAdd = false;
  }

  makePopular(plan: PricingPlan): void {
    this.plans.forEach(p => p.popular = false);
    plan.popular = true;
  }

  toggle(plan: PricingPlan): void {
    plan.active = !plan.active;
  }

  editPrice(plan: PricingPlan): void {

    const newPrice = prompt(
      'Navin Price taka - ' + plan.name,
      plan.price
    );

    if (newPrice && newPrice.trim()) {
      plan.price = this.formatPrice(newPrice);
    }
  }

  delete(plan: PricingPlan): void {

    if (confirm(plan.name + ' delete karaycha ka?')) {
      this.plans = this.plans.filter(p => p !== plan);
    }
  }
}
