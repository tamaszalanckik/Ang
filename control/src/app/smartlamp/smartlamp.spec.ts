import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Smartlamp } from './smartlamp';

describe('Smartlamp', () => {
  let component: Smartlamp;
  let fixture: ComponentFixture<Smartlamp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Smartlamp],
    }).compileComponents();

    fixture = TestBed.createComponent(Smartlamp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
