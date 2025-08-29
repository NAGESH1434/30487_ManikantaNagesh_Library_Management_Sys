import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookAeComponent } from './book-ae.component';

describe('BookAeComponent', () => {
  let component: BookAeComponent;
  let fixture: ComponentFixture<BookAeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BookAeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookAeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
