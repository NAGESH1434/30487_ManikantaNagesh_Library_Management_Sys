import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
interface Rental {
  borrow_id: number;
  borrow_date: string;
  return_date: string;
  memberId: number;
  bookId: number;
  status: string;
}

@Component({
  selector: 'app-rental-form',
  templateUrl: './rental-form.component.html',
  styleUrls: ['./rental-form.component.css']
})
export class RentalFormComponent implements OnInit {
  @Input() rental: any;
  @Input() members: any[] = [];
  @Input() books: any[] = [];
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  constructor() {}

  ngOnInit(): void {}

  saveRental() {
    if (this.rental) {
      
      if (this.rental.status === 'Returned' && !this.rental.return_date) {
        this.rental.return_date = new Date().toISOString().split('T')[0];
      }
      this.save.emit(this.rental);
    }
  }
}
