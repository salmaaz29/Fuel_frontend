import { TestBed } from '@angular/core/testing';

import { Carburant } from './carburant';

describe('Carburant', () => {
  let service: Carburant;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Carburant);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
