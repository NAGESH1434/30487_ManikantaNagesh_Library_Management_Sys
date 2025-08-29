import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberAeComponent } from './member-ae.component';

describe('MemberAeComponent', () => {
  let component: MemberAeComponent;
  let fixture: ComponentFixture<MemberAeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MemberAeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MemberAeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
