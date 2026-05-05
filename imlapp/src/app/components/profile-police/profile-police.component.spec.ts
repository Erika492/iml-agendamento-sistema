import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfilePoliceComponent } from './profile-police.component';

describe('ProfilePoliceComponent', () => {
  let component: ProfilePoliceComponent;
  let fixture: ComponentFixture<ProfilePoliceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProfilePoliceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfilePoliceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
