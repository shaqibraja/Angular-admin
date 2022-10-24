import { TestBed } from '@angular/core/testing';

import { ExceluploadService } from './excelupload.service';

describe('ExceluploadService', () => {
  let service: ExceluploadService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExceluploadService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
