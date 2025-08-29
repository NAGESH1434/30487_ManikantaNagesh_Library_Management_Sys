import { Component, OnInit } from '@angular/core';
import { Rental, RentalService } from '../rental.service';
import { MemberService } from '../member.service';
import { BookService } from '../book.service';
import { Member } from '../member.service';
import { Book } from '../book.service';
import { NgForm } from '@angular/forms';


@Component({
  selector: 'app-rental-ae',
  templateUrl: './rental-ae.component.html',
  styleUrls: ['./rental-ae.component.css']
})
export class RentalAeComponent implements OnInit {
  rental: Rental = {
    memberId: 0,
    bookId: 0,
    rental_date: '',
    return_date: '',
    rental_id: 0
  };

  members: any[] = [];
  books: any[] = [];

   today: string = new Date().toISOString().split('T')[0];
  constructor(
    private rentalService: RentalService,
    private memberService: MemberService,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    this.memberService.getMembers().subscribe(data => this.members = data);
    this.bookService.getBooks().subscribe(data => this.books = data);
  }

  onSubmit(form: NgForm): void {
    if (form.valid) {
      this.rentalService.addRental(this.rental).subscribe(() => {
        alert('Rental saved!');
        form.resetForm();
      });
    }
  }
}