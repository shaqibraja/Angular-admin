import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditListMarqueeComponent } from './edit-list-marquee.component';

describe('EditListMarqueeComponent', () => {
  let component: EditListMarqueeComponent;
  let fixture: ComponentFixture<EditListMarqueeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditListMarqueeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditListMarqueeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
