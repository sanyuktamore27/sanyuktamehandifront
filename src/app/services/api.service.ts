
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private base = 'https://sanyuktamehandiback.onrender.com/api';

  constructor(private http: HttpClient) {}

  // =====================================
  // AUTH
  // =====================================

  register(data: any) {
    return this.http.post<any>(
      `${this.base}/auth/register`,
      data,
      { withCredentials: true }
    );
  }

  login(data: any) {
    return this.http.post<any>(
      `${this.base}/auth/login`,
      data,
      { withCredentials: true }
    );
  }

  adminLogin(data: any) {
    return this.http.post<any>(
      `${this.base}/auth/admin-login`,
      data,
      { withCredentials: true }
    );
  }

  logout() {
    return this.http.post<any>(
      `${this.base}/auth/logout`,
      {},
      { withCredentials: true }
    );
  }

  getProfile() {
    return this.http.get<any>(
      `${this.base}/auth/profile`,
      { withCredentials: true }
    );
  }

  // =====================================
  // FEEDBACK
  // =====================================

  addFeedback(data: any) {
    return this.http.post<any>(
      `${this.base}/feedback`,
      data,
      { withCredentials: true }
    );
  }

  getApprovedFeedback() {
    return this.http.get<any>(
      `${this.base}/feedback/approved`
    );
  }

  getFeedback() {
    return this.http.get<any>(
      `${this.base}/feedback`,
      { withCredentials: true }
    );
  }

  updateFeedbackApproval(id: string, isApproved: boolean) {
    return this.http.put<any>(
      `${this.base}/feedback/${id}/approval`,
      { isApproved },
      { withCredentials: true }
    );
  }

  deleteFeedback(id: string) {
    return this.http.delete<any>(
      `${this.base}/feedback/${id}`,
      { withCredentials: true }
    );
  }

  // =====================================
  // ENQUIRIES
  // =====================================

  addEnquiry(data: any) {
    return this.http.post<any>(
      `${this.base}/enquiries`,
      data,
      { withCredentials: true }
    );
  }

  getEnquiries() {
    return this.http.get<any>(
      `${this.base}/enquiries`,
      { withCredentials: true }
    );
  }

  updateEnquiryStatus(id: string, status: string) {
    return this.http.put<any>(
      `${this.base}/enquiries/${id}`,
      { status },
      { withCredentials: true }
    );
  }

  deleteEnquiry(id: string) {
    return this.http.delete<any>(
      `${this.base}/enquiries/${id}`,
      { withCredentials: true }
    );
  }

  // =====================================
  // BOOKINGS
  // =====================================

  // ADD NEW BOOKING
  addBooking(data: any) {
    return this.http.post<any>(
      `${this.base}/bookings`,
      data,
      { withCredentials: true }
    );
  }

  // GET ALL BOOKINGS - ADMIN DASHBOARD
  getBookings() {
    return this.http.get<any>(
      `${this.base}/bookings`,
      { withCredentials: true }
    );
  }

  // GET LOGGED-IN USER'S PREVIOUS ORDERS
  getMyOrders() {
    return this.http.get<any>(
      `${this.base}/bookings/my-orders`,
      { withCredentials: true }
    );
  }

  // UPDATE BOOKING
  updateBooking(id: string, data: any) {
    return this.http.put<any>(
      `${this.base}/bookings/${id}`,
      data,
      { withCredentials: true }
    );
  }

  // DELETE BOOKING
  deleteBooking(id: string) {
    return this.http.delete<any>(
      `${this.base}/bookings/${id}`,
      { withCredentials: true }
    );
  }

  // =====================================
  // USERS
  // =====================================

  getUsers() {
    return this.http.get<any>(
      `${this.base}/users`,
      { withCredentials: true }
    );
  }

  getUserStats() {
    return this.http.get<any>(
      `${this.base}/users/stats`,
      { withCredentials: true }
    );
  }

  getSingleUser(id: string) {
    return this.http.get<any>(
      `${this.base}/users/${id}`,
      { withCredentials: true }
    );
  }

  updateUserRole(id: string, role: string) {
    return this.http.put<any>(
      `${this.base}/users/${id}/role`,
      { role },
      { withCredentials: true }
    );
  }

  deleteUser(id: string) {
    return this.http.delete<any>(
      `${this.base}/users/${id}`,
      { withCredentials: true }
    );
  }

  // =====================================
  // CATEGORIES
  // =====================================

  getCategories() {
    return this.http.get<any>(
      `${this.base}/categories`
    );
  }

  getSingleCategory(id: string) {
    return this.http.get<any>(
      `${this.base}/categories/${id}`
    );
  }

  addCategory(data: any) {
    return this.http.post<any>(
      `${this.base}/categories`,
      data,
      { withCredentials: true }
    );
  }

  updateCategory(id: string, data: any) {
    return this.http.put<any>(
      `${this.base}/categories/${id}`,
      data,
      { withCredentials: true }
    );
  }

  deleteCategory(id: string) {
    return this.http.delete<any>(
      `${this.base}/categories/${id}`,
      { withCredentials: true }
    );
  }

  // =====================================
  // DESIGNS
  // =====================================

  getDesigns() {
    return this.http.get<any>(
      `${this.base}/designs`
    );
  }

  updateAllDesignPrices() {
    return this.http.put<any>(
      `${this.base}/designs/bulk-prices`,
      {},
      { withCredentials: true }
    );
  }

  getSingleDesign(id: string) {
    return this.http.get<any>(
      `${this.base}/designs/${id}`
    );
  }

  addDesign(data: any) {
    return this.http.post<any>(
      `${this.base}/designs`,
      data,
      { withCredentials: true }
    );
  }

  updateDesign(id: string, data: any) {
    return this.http.put<any>(
      `${this.base}/designs/${id}`,
      data,
      { withCredentials: true }
    );
  }

  deleteDesign(id: string) {
    return this.http.delete<any>(
      `${this.base}/designs/${id}`,
      { withCredentials: true }
    );
  }

}
