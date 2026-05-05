import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoliceAreaComponent } from './police-area.component';

describe('PoliceAreaComponent', () => {
  let component: PoliceAreaComponent;
  let fixture: ComponentFixture<PoliceAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PoliceAreaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoliceAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});


