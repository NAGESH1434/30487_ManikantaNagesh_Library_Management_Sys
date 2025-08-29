import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalAeComponent } from './rental-ae.component';

describe('RentalAeComponent', () => {
  let component: RentalAeComponent;
  let fixture: ComponentFixture<RentalAeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentalAeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RentalAeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
