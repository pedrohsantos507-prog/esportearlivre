import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtletaComponent } from './atleta-component';
import { Listaatletas } from '../listaatletas/listaatletas';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('AtletaComponent', () => {
  let component: AtletaComponent;
  let fixture: ComponentFixture<AtletaComponent>;
  let service: Listaatletas;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtletaComponent],
      providers: [Listaatletas],
    }).compileComponents();
    service = TestBed.inject(Listaatletas);

    fixture = TestBed.createComponent(AtletaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('Resultado esperado é calcular corretamente a idade', () => {
    const resultado = service.calcularIdade('2003-09-20');
    expect(resultado).toBe(22);
  });
});
