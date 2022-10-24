import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditHomeCourseComponent } from './edit-home-course.component';

describe('EditHomeCourseComponent', () => {
  let component: EditHomeCourseComponent;
  let fixture: ComponentFixture<EditHomeCourseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditHomeCourseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditHomeCourseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
