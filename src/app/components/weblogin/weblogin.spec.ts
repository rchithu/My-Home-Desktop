import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Weblogin } from './weblogin';

describe('Weblogin', () => {
  let component: Weblogin;
  let fixture: ComponentFixture<Weblogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Weblogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Weblogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
