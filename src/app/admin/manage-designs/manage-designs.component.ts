
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-manage-designs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-designs.component.html',
  styleUrl: './manage-designs.component.css'
})
export class ManageDesignsComponent implements OnInit {

  search = '';
  filterCat = 'All';

  showAdd = false;
  isEditing = false;
  editingId = '';

  newName = '';
  newCat = 'Bridal Mehandi';
  newPrice = '';
  newImg = '';

  isLoading = false;
  isSaving = false;

  errorMessage = '';

  categories = [
    'All',
    'Bridal Mehandi',
    'Arabic Design',
    'Engagement Special',
    'Simple Floral',
    'Baby Shower',
    'Festive Special'
  ];

  designs: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadDesigns();
  }

  // LOAD DESIGNS FROM MONGODB
  loadDesigns(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.api.getDesigns().subscribe({

      next: (res: any) => {

        const list = res.designs || [];

        // REMOVE OLD WRONG IMAGE PATHS
        const validDesigns = list.filter((d: any) => {

          if (d.cat === 'Engagement Special') {
            return /^\/e[1-9]\.jpg$/i.test(d.img || '');
          }

          if (d.cat === 'Simple Floral') {
            return /^\/s[1-9]\.jpg$/i.test(d.img || '');
          }

          return true;
        });

        // REMOVE DUPLICATE IMAGE RECORDS FROM DISPLAY
        const uniqueDesigns = new Map();

        validDesigns.forEach((d: any) => {

          const key = `${d.cat}|${d.img}`;

          if (!uniqueDesigns.has(key)) {
            uniqueDesigns.set(key, d);
          }

        });

        this.designs = Array.from(uniqueDesigns.values()).map(
          (d: any) => ({
            ...d,
            active: d.isActive !== false,
            price: Number(d.price || 0),
            likes: Number(d.likes || 0)
          })
        );

        this.isLoading = false;

        console.log('Total Designs:', this.designs.length);
        console.log('Engagement:', this.designs.filter(
          d => d.cat === 'Engagement Special'
        ).length);
        console.log('Simple:', this.designs.filter(
          d => d.cat === 'Simple Floral'
        ).length);

      },

      error: (error: any) => {

        console.error('Load Designs Error:', error);

        this.errorMessage =
          'Designs load zale nahit. Backend check kara.';

        this.isLoading = false;

      }

    });

  }

  // FILTER DESIGNS
  get filteredList(): any[] {

    return this.designs.filter((d: any) => {

      const searchText = this.search.toLowerCase().trim();

      const mSearch =
        (d.name || '').toLowerCase().includes(searchText) ||
        (d.cat || '').toLowerCase().includes(searchText);

      const mCat =
        this.filterCat === 'All' ||
        d.cat === this.filterCat;

      return mSearch && mCat;

    });

  }

  // OPEN ADD FORM
  openAddForm(): void {

    this.resetForm();

    this.isEditing = false;
    this.showAdd = true;

  }

  // ADD DESIGN
  addDesign(): void {

    if (!this.newName.trim()) {
      alert('Design name taka!');
      return;
    }

    if (
      this.newPrice === '' ||
      !Number.isFinite(Number(this.newPrice)) ||
      Number(this.newPrice) < 0
    ) {
      alert('Valid price taka!');
      return;
    }

    if (!this.newCat || this.newCat === 'All') {
      alert('Category select kara!');
      return;
    }

    if (!this.newImg.trim()) {
      alert('Image URL taka!');
      return;
    }

    const data = {
      name: this.newName.trim(),
      cat: this.newCat,
      price: Number(this.newPrice),
      img: this.newImg.trim()
    };

    this.isSaving = true;

    this.api.addDesign(data).subscribe({

      next: () => {

        alert('Design successfully add zala!');

        this.isSaving = false;
        this.showAdd = false;

        this.resetForm();
        this.loadDesigns();

      },

      error: (error: any) => {

        console.error('Add Design Error:', error);

        alert(error.error?.message || 'Design add zala nahi!');

        this.isSaving = false;

      }

    });

  }

  // OPEN EDIT FORM
  editDesign(d: any): void {

    this.isEditing = true;
    this.showAdd = true;

    this.editingId = d._id;

    this.newName = d.name;
    this.newCat = d.cat;
    this.newPrice = String(d.price);
    this.newImg = d.img || '';

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  }

  // UPDATE DESIGN
  updateDesign(): void {

    if (!this.editingId) {
      alert('Design ID sapadla nahi!');
      return;
    }

    if (!this.newName.trim()) {
      alert('Design name taka!');
      return;
    }

    if (
      this.newPrice === '' ||
      !Number.isFinite(Number(this.newPrice)) ||
      Number(this.newPrice) < 0
    ) {
      alert('Valid price taka!');
      return;
    }

    if (!this.newCat || this.newCat === 'All') {
      alert('Category select kara!');
      return;
    }

    if (!this.newImg.trim()) {
      alert('Image URL taka!');
      return;
    }

    const data = {
      name: this.newName.trim(),
      cat: this.newCat,
      price: Number(this.newPrice),
      img: this.newImg.trim()
    };

    this.isSaving = true;

    this.api.updateDesign(this.editingId, data).subscribe({

      next: () => {

        alert('Design successfully update zala!');

        this.isSaving = false;
        this.showAdd = false;

        this.resetForm();
        this.loadDesigns();

      },

      error: (error: any) => {

        console.error('Update Design Error:', error);

        alert(error.error?.message || 'Design update zala nahi!');

        this.isSaving = false;

      }

    });

  }

  // HIDE / SHOW DESIGN
  toggle(d: any): void {

    const newStatus = !d.active;

    this.api.updateDesign(d._id, {
      isActive: newStatus
    }).subscribe({

      next: () => {

        d.active = newStatus;
        d.isActive = newStatus;

      },

      error: (error: any) => {

        console.error('Status Update Error:', error);

        alert('Design status update zala nahi!');

      }

    });

  }

  // LIKE DESIGN
  like(d: any): void {

    const newLikes = Number(d.likes || 0) + 1;

    this.api.updateDesign(d._id, {
      likes: newLikes
    }).subscribe({

      next: () => {

        d.likes = newLikes;

      },

      error: (error: any) => {

        console.error('Like Error:', error);

      }

    });

  }

  // DELETE DESIGN
  delete(d: any): void {

    if (!confirm(d.name + ' delete karaychi ka?')) {
      return;
    }

    this.api.deleteDesign(d._id).subscribe({

      next: () => {

        alert('Design delete zala!');

        this.designs = this.designs.filter(
          (x: any) => x._id !== d._id
        );

      },

      error: (error: any) => {

        console.error('Delete Design Error:', error);

        alert('Design delete zala nahi!');

      }

    });

  }

  // RESET FORM
  resetForm(): void {

    this.newName = '';
    this.newCat = 'Bridal Mehandi';
    this.newPrice = '';
    this.newImg = '';

    this.editingId = '';
    this.isEditing = false;

  }

  // CLOSE FORM
  closeForm(): void {

    this.showAdd = false;
    this.resetForm();

  }

}
