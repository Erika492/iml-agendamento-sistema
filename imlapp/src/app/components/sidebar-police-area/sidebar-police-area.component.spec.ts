import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarPoliceAreaComponent } from './sidebar-police-area.component';

describe('SidebarPoliceAreaComponent', () => {
  let component: SidebarPoliceAreaComponent;
  let fixture: ComponentFixture<SidebarPoliceAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SidebarPoliceAreaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarPoliceAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
