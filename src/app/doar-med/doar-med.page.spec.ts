import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DoarMedPage } from './doar-med.page';

describe('DoarMedPage', () => {
  let component: DoarMedPage;
  let fixture: ComponentFixture<DoarMedPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DoarMedPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
