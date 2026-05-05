import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CanceledAppointmentsComponent } from './canceled-appointments.component';

describe('CanceledAppointmentsComponent', () => {
  let component: CanceledAppointmentsComponent;
  let fixture: ComponentFixture<CanceledAppointmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CanceledAppointmentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CanceledAppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
