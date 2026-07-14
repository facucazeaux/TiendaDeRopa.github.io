import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PrendaDataService } from './prenda-data';

describe('PrendaDataService', () => {
  let service: PrendaDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(PrendaDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});