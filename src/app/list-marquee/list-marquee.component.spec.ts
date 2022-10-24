import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListMarqueeComponent } from './list-marquee.component';

describe('ListMarqueeComponent', () => {
  let component: ListMarqueeComponent;
  let fixture: ComponentFixture<ListMarqueeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListMarqueeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListMarqueeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
