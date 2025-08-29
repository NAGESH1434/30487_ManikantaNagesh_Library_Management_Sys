import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';

export interface Book {
  bookId: number;
  author: string;
  category: string;
  status: string;   // e.g., "AVAILABLE" | "BORROWED"
  title: string;
}

@Injectable({ providedIn: 'root' })
export class BookService {
  private apiUrl = 'http://localhost:8081/api/books';
constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  addBook(book: Omit<Book, 'bookId'>): Observable<Book> {
    return this.http.post<Book>(this.apiUrl, book);
  }

  updateBook(book: Book): Observable<Book> {
    return this.http.put<Book>(`${this.apiUrl}/${book.bookId}`, book);
  }

  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  markBorrowed(bookId: number): Observable<Book> {
    return this.http.patch<Book>(`${this.apiUrl}/${bookId}/borrow`, {});
  }

  markReturned(bookId: number): Observable<Book> {
    return this.http.patch<Book>(`${this.apiUrl}/${bookId}/return`, {});
  }
}