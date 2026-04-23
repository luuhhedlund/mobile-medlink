import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalhesMedPage } from './detalhes-med.page';

describe('DetalhesMedPage', () => {
  let component: DetalhesMedPage;
  let fixture: ComponentFixture<DetalhesMedPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalhesMedPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
