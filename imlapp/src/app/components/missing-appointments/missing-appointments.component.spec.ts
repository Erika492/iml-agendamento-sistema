import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissingAppointmentsComponent } from './missing-appointments.component';

describe('MissingAppointmentsComponent', () => {
  let component: MissingAppointmentsComponent;
  let fixture: ComponentFixture<MissingAppointmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MissingAppointmentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MissingAppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
