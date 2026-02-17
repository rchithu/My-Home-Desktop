import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroceryApp } from './grocery-app';

describe('GroceryApp', () => {
  let component: GroceryApp;
  let fixture: ComponentFixture<GroceryApp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroceryApp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroceryApp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
