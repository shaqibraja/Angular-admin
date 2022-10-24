import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListNotificatioComponent } from './list-notificatio.component';

describe('ListNotificatioComponent', () => {
  let component: ListNotificatioComponent;
  let fixture: ComponentFixture<ListNotificatioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListNotificatioComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListNotificatioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
