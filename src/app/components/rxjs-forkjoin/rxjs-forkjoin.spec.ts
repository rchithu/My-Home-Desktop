import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsForkjoin } from './rxjs-forkjoin';

describe('RxjsForkjoin', () => {
  let component: RxjsForkjoin;
  let fixture: ComponentFixture<RxjsForkjoin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsForkjoin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RxjsForkjoin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
