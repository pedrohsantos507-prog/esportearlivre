import { TestBed } from '@angular/core/testing';

import { AtletaComponent } from './atleta-component';
import { Listaatletas } from '../listaatletas/listaatletas';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { Atleta } from '../../models/atleta';

describe('AtletaComponent', () => {
  let service: Listaatletas;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtletaComponent],
      providers: [Listaatletas, provideHttpClientTesting()],
    }).compileComponents();
    service = TestBed.inject(Listaatletas);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('Resultado esperado é calcular corretamente a idade', () => {
    const resultado = service.calcularIdade('2003-09-20');
    expect(resultado).toBe(22);
  });
  it('resultado esperado a lista de atletas', () => {
    const atletas: Atleta[] = [
      {
        nome: 'Rute',
        cpf: 78945612300,
        sexo: '',
        cep: 49001456,
        ruaLogradouro: 'Rua Capela',
        bairro: 'Centro',
        cidade: 'Aracaju',
        uf: 'SE',
        dataNascimento: '1980-02-12',
        id: 1,
      },
      {
        nome: 'Maria',
        cpf: 78945612300,
        sexo: '',
        cep: 49001456,
        ruaLogradouro: 'Rua Capela',
        bairro: 'Centro',
        cidade: 'Aracaju',
        uf: 'SE',
        dataNascimento: '1980-02-12',
        id: 2,
      },
    ];

    service.listarAtletas().subscribe((result) => {
      expect(result).toEqual(atletas);
    });
  });
});
