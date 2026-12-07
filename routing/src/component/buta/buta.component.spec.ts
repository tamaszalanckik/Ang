import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButaComponent } from './buta.component';

describe('ButaComponent', () => {
  let component: ButaComponent;
  let fixture: ComponentFixture<ButaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
