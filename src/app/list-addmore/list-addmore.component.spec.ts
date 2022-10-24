import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAddmoreComponent } from './list-addmore.component';

describe('ListAddmoreComponent', () => {
  let component: ListAddmoreComponent;
  let fixture: ComponentFixture<ListAddmoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListAddmoreComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAddmoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
