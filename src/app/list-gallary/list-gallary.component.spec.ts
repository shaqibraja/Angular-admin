import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListGallaryComponent } from './list-gallary.component';

describe('ListGallaryComponent', () => {
  let component: ListGallaryComponent;
  let fixture: ComponentFixture<ListGallaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListGallaryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListGallaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
