import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Beszuras } from './beszuras';

describe('Beszuras', () => {
  let component: Beszuras;
  let fixture: ComponentFixture<Beszuras>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Beszuras],
    }).compileComponents();

    fixture = TestBed.createComponent(Beszuras);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
