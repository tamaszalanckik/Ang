import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BemuComponent } from './bemu.component';

describe('BemuComponent', () => {
  let component: BemuComponent;
  let fixture: ComponentFixture<BemuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BemuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BemuComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
