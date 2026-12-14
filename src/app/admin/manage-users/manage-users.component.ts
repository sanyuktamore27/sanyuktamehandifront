
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  city?: string;
  occasion?: string;
  date?: string;
  role: string;
  createdAt?: string;
}

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-users.component.html',
  styleUrl: './manage-users.component.css'
})
export class ManageUsersComponent implements OnInit {

  search = '';
  filterRole = 'All';

  users: User[] = [];

  loading = false;
  errorMessage = '';
  successMessage = '';

  totalUsers = 0;
  customerCount = 0;
  adminCount = 0;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadUserStats();
  }

  // LOAD ALL USERS
  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api.getUsers().subscribe({
      next: (response: any) => {
        this.users = response.users || [];
        this.totalUsers = response.total ?? this.users.length;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage =
          error.error?.message || 'Failed to load users.';
        console.error('Get Users Error:', error);
      }
    });
  }

  // LOAD USER STATISTICS
  loadUserStats(): void {
    this.api.getUserStats().subscribe({
      next: (response: any) => {
        this.totalUsers = response.totalUsers ?? this.users.length;
        this.customerCount = response.customerCount ?? 0;
        this.adminCount = response.adminCount ?? 0;
      },
      error: (error) => {
        console.error('User Stats Error:', error);
      }
    });
  }

  // FILTER USERS
  get filteredList(): User[] {
    return this.users.filter(user => {

      const searchText = (
        (user.name || '') + ' ' +
        (user.email || '') + ' ' +
        (user.phone || '')
      ).toLowerCase();

      const matchesSearch = searchText.includes(
        this.search.trim().toLowerCase()
      );

      const matchesRole =
        this.filterRole === 'All' ||
        user.role === this.filterRole;

      return matchesSearch && matchesRole;
    });
  }

  // CHANGE USER ROLE
  makeAdmin(user: User): void {

    const newRole = user.role === 'admin' ? 'user' : 'admin';

    const message = newRole === 'admin'
      ? 'Are you sure you want to make ' + user.name + ' an Admin?'
      : 'Are you sure you want to remove Admin role from ' + user.name + '?';

    if (!confirm(message)) {
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';

    this.api.updateUserRole(user._id, newRole).subscribe({
      next: (response: any) => {
        this.successMessage =
          response.message || 'User role updated successfully.';

        this.loadUsers();
        this.loadUserStats();
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Role update failed.';
        console.error('Update Role Error:', error);
      }
    });
  }

  // DELETE USER
  delete(user: User): void {

    if (user.role === 'admin') {
      this.errorMessage = 'Admin users cannot be deleted.';
      return;
    }

    if (!confirm('Are you sure you want to delete ' + user.name + '?')) {
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';

    this.api.deleteUser(user._id).subscribe({
      next: (response: any) => {
        this.successMessage =
          response.message || 'User deleted successfully.';

        this.loadUsers();
        this.loadUserStats();
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'User delete failed.';
        console.error('Delete User Error:', error);
      }
    });
  }

  // CALL USER
  call(user: User): void {
    if (!user.phone) {
      alert('Phone number is not available.');
      return;
    }

    window.open('tel:' + user.phone);
  }

  // WHATSAPP USER
  whatsapp(user: User): void {
    if (!user.phone) {
      alert('Phone number is not available.');
      return;
    }

    const phone = user.phone.replace(/\D/g, '');

    const whatsappNumber = phone.length === 10
      ? '91' + phone
      : phone;

    const message =
      'Hello ' + user.name +
      '! Greetings from Sanyukta Mehandi Atelier.';

    window.open(
      'https://wa.me/' + whatsappNumber +
      '?text=' + encodeURIComponent(message),
      '_blank'
    );
  }
}
