import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KapcsComponent } from './kapcs.component';

describe('KapcsComponent', () => {
  let component: KapcsComponent;
  let fixture: ComponentFixture<KapcsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KapcsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(KapcsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
