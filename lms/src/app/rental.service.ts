import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Rental {
  rental_id: number;
  bookId: number;
  memberId: number;
  rental_date: string;
  return_date: string;
}

@Injectable({
  providedIn: 'root'
})

export class RentalService {
  private apiUrl = 'http://localhost:8081/api/rentals';

  constructor(private http: HttpClient) {}

  getRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(this.apiUrl);
  }

  addRental(rental: Rental): Observable<Rental> {
    return this.http.post<Rental>(this.apiUrl, rental);
  }

  updateRental(rental: Rental): Observable<Rental> {
    return this.http.put<Rental>(`${this.apiUrl}/${rental.rental_id}`, rental);
  }

  deleteRental(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}