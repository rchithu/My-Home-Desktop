import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Localstorage } from './localstorage';

describe('Localstorage', () => {
  let component: Localstorage;
  let fixture: ComponentFixture<Localstorage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Localstorage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Localstorage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
