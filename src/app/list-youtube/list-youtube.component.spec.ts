import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListYoutubeComponent } from './list-youtube.component';

describe('ListYoutubeComponent', () => {
  let component: ListYoutubeComponent;
  let fixture: ComponentFixture<ListYoutubeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListYoutubeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListYoutubeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
