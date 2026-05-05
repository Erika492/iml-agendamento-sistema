import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutDpvatComponent } from './about-dpvat.component';

describe('AboutDpvatComponent', () => {
  let component: AboutDpvatComponent;
  let fixture: ComponentFixture<AboutDpvatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AboutDpvatComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutDpvatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
