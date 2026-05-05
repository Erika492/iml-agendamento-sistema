import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DaysFormComponent } from './days-form.component';

describe('DaysFormComponent', () => {
  let component: DaysFormComponent;
  let fixture: ComponentFixture<DaysFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DaysFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DaysFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
