import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listaatletas } from './listaatletas';

describe('Listaatletas', () => {
  let component: Listaatletas;
  let fixture: ComponentFixture<Listaatletas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listaatletas],
    }).compileComponents();

    fixture = TestBed.createComponent(Listaatletas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
