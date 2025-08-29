import { Component, OnInit } from '@angular/core';
import { BookService, Book } from '../book.service';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnInit {
  books: Book[] = [];

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.bookService.getBooks().subscribe((data: Book[]) => {
      this.books = data;
    });
  }

  editBook(book: Book): void {
    console.log("Editing book:", book);
  }

  deleteBook(bookId: number): void {
    this.bookService.deleteBook(bookId).subscribe(() => this.loadBooks());
  }

  markBorrowed(bookId: number): void {
    this.bookService.markBorrowed(bookId).subscribe(() => this.loadBooks());
  }

  markReturned(bookId: number): void {
    this.bookService.markReturned(bookId).subscribe(() => this.loadBooks());
  }
}