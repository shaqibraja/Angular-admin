import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAddmoreComponent } from './edit-addmore.component';

describe('EditAddmoreComponent', () => {
  let component: EditAddmoreComponent;
  let fixture: ComponentFixture<EditAddmoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditAddmoreComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditAddmoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
