import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheaduleFormComponent } from './scheadule-form.component';

describe('ScheaduleFormComponent', () => {
  let component: ScheaduleFormComponent;
  let fixture: ComponentFixture<ScheaduleFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScheaduleFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScheaduleFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
