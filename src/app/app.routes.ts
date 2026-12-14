
import { Routes } from '@angular/router';

// ===== GUEST LAYOUT =====
import { GuestLayoutComponent } from './layout/guest-layout/guest-layout.component';
import { HomeComponent } from './guest/home/home.component';
import { AboutUsComponent } from './guest/about-us/about-us.component';
import { MehandiDesignsComponent } from './guest/mehandi-designs/mehandi-designs.component';
import { LatestTrendingDesignsComponent } from './guest/latest-trending-designs/latest-trending-designs.component';
import { PackagesComponent } from './guest/packages/packages.component';
import { FeedbackComponent } from './guest/feedback/feedback.component';
import { RegisterComponent } from './guest/register/register.component';
import { LoginComponent } from './guest/login/login.component';

// ===== USER LAYOUT =====
import { UserLayoutComponent } from './layout/user-layout/user-layout.component';
import { HomeComponent as UserHomeComponent } from './user/home/home.component';
import { BookAppointmentComponent } from './user/book-appointment/book-appointment.component';
import { SelectDesignsComponent } from './user/select-designs/select-designs.component';
import { LatestBridalDesignsComponent } from './user/latest-bridal-designs/latest-bridal-designs.component';
import { MyPreviousOrdersComponent } from './user/my-previous-orders/my-previous-orders.component';
import { UserFeedbackComponent } from './user/feedback/feedback.component';
import { ContactUsComponent } from './user/contact-us/contact-us.component';

// ===== ADMIN =====
import { AdminLoginComponent } from './admin/admin-login/admin-login.component';
import { AdminDashboardComponent } from './admin/dashboard/dashboard.component';
import { ManageCategoriesComponent } from './admin/manage-categories/manage-categories.component';
import { ManageDesignsComponent } from './admin/manage-designs/manage-designs.component';
import { ManageAppointmentsComponent } from './admin/manage-appointments/manage-appointments.component';
import { ManageEnquiriesComponent } from './admin/manage-enquiries/manage-enquiries.component';
import { ManageFeedbackComponent } from './admin/manage-feedback/manage-feedback.component';
import { ManagePricingComponent } from './admin/manage-pricing/manage-pricing.component';
import { ManageUsersComponent } from './admin/manage-users/manage-users.component';

export const routes: Routes = [

  // ===== 1. GUEST =====
  {
    path: '',
    component: GuestLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'about-us', component: AboutUsComponent },
      { path: 'mehandi-designs', component: MehandiDesignsComponent },
      { path: 'latest-trending-designs', component: LatestTrendingDesignsComponent },
      { path: 'packages', component: PackagesComponent },
      { path: 'feedback', component: FeedbackComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'login', component: LoginComponent }
    ]
  },

  // ===== 2. USER =====
  {
    path: 'user',
    component: UserLayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: UserHomeComponent },
      { path: 'book-appointment', component: BookAppointmentComponent },
      { path: 'select-designs', component: SelectDesignsComponent },
      { path: 'latest-bridal-designs', component: LatestBridalDesignsComponent },
      { path: 'my-previous-orders', component: MyPreviousOrdersComponent },
      { path: 'feedback', component: UserFeedbackComponent },
      { path: 'contact-us', component: ContactUsComponent }
    ]
  },

  // ===== 3. ADMIN LOGIN =====
  { path: 'admin/login', component: AdminLoginComponent },

  // ===== 4. ADMIN PAGES =====
  { path: 'admin/dashboard', component: AdminDashboardComponent },
  { path: 'admin/manage-categories', component: ManageCategoriesComponent },
  { path: 'admin/manage-designs', component: ManageDesignsComponent },
  { path: 'admin/manage-appointments', component: ManageAppointmentsComponent },
  { path: 'admin/manage-enquiries', component: ManageEnquiriesComponent },
  { path: 'admin/manage-feedback', component: ManageFeedbackComponent },
  { path: 'admin/manage-pricing', component: ManagePricingComponent },
  { path: 'admin/manage-users', component: ManageUsersComponent },

  // ===== 5. UNKNOWN URL =====
  { path: '**', redirectTo: '' }

];
