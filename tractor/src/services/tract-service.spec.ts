import { TestBed } from '@angular/core/testing';
import { TractService } from './tract-service';

describe('TractService', () => {
  let service: TractService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TractService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
