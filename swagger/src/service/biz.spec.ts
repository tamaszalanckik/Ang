import { TestBed } from '@angular/core/testing';
import { Biz } from './biz';

describe('Biz', () => {
  let service: Biz;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Biz);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
