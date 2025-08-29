import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
//import { BookService } from '../book.service';
import { BookService, Book } from '../book.service';


@Component({
  selector: 'app-book-ae',
  templateUrl: './book-ae.component.html',
  styleUrls: ['./book-ae.component.css']
})
export class BookAeComponent implements OnInit {
  books: Book[] = [];
  book: Partial<Book> = { title: '', author: '', status: 'AVAILABLE' };
  editing = false;

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.bookService.getBooks().subscribe((data: Book[]) => this.books = data);
  }

  saveBook(): void {
    if (this.editing && this.book.bookId) {
      this.bookService.updateBook(this.book as Book).subscribe(() => this.loadBooks());
    } else {
      this.bookService.addBook(this.book as Omit<Book, 'bookId'>).subscribe(() => this.loadBooks());
    }
    this.resetForm();
  }

  editBook(b: Book): void {
    this.book = { ...b };
    this.editing = true;
  }

  deleteBook(id?: number): void {
    if (id) {
      this.bookService.deleteBook(id).subscribe(() => this.loadBooks());
    }
  }

  resetForm(): void {
    this.book = { title: '', author: '', status: 'AVAILABLE' };
    this.editing = false;
  }
}