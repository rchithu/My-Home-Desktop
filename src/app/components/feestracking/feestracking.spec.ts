import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Feestracking } from './feestracking';

describe('Feestracking', () => {
  let component: Feestracking;
  let fixture: ComponentFixture<Feestracking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Feestracking]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Feestracking);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
