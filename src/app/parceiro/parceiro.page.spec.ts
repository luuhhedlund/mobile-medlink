import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ParceiroPage } from './parceiro.page';

describe('ParceiroPage', () => {
  let component: ParceiroPage;
  let fixture: ComponentFixture<ParceiroPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ParceiroPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
