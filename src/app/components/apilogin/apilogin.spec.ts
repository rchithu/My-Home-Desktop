import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Apilogin } from './apilogin';

describe('Apilogin', () => {
  let component: Apilogin;
  let fixture: ComponentFixture<Apilogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Apilogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Apilogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
