import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Logindashboard } from './logindashboard';

describe('Logindashboard', () => {
  let component: Logindashboard;
  let fixture: ComponentFixture<Logindashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Logindashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Logindashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
