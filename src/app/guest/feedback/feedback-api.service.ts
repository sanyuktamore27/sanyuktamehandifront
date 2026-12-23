import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Feedback {
  _id?: string;
  name: string;
  phone?: string;
  occasion: string;
  message: string;
  rating: number;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class FeedbackApiService {
  private readonly apiUrl = 'https://sanyuktamehandiback.onrender.com/api/feedback';

  constructor(private http: HttpClient) {}

  getFeedback(): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(this.apiUrl);
  }

  addFeedback(data: Omit<Feedback, '_id' | 'createdAt'>): Observable<Feedback> {
    return this.http.post<Feedback>(this.apiUrl, data);
  }
}