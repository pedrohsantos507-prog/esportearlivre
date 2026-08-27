import { TestBed } from '@angular/core/testing';

import { AtletaComponent } from './atleta-component';

import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { Atleta } from '../../models/atleta';

import { AtletaService } from '../../service/atleta-service';

describe('AtletaComponent', () => {
  let service: AtletaService;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtletaComponent],

      providers: [AtletaService, provideHttpClientTesting()],
    }).compileComponents();

    service = TestBed.inject(AtletaService);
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

    const requisicao = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta',
    );

    expect(requisicao.request.method).toBe('GET');

    requisicao.flush(atletas);
  });

  it('resultado esperado ao adicionar atleta', () => {
    const atleta: Atleta = {
      nome: 'Maria',
      cpf: 78945612300,
      sexo: '',
      cep: 49001456,
      ruaLogradouro: 'Rua Capela',
      bairro: 'Centro',
      cidade: 'Aracaju',
      uf: 'SE',
      dataNascimento: '1980-02-12',
      id: 3,
    };

    service.adicionarAtleta(atleta).subscribe((result) => {
      expect(result).toEqual(atleta);
    });

    const requisicao = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta',
    );

    expect(requisicao.request.method).toBe('POST');

    requisicao.flush(atleta);
  });

  it('resultado esperado ao excluir atleta', () => {
    const atleta: Atleta = {
      nome: 'Maria',
      cpf: 78945612300,
      sexo: '',
      cep: 49001456,
      ruaLogradouro: 'Rua Capela',
      bairro: 'Centro',
      cidade: 'Aracaju',
      uf: 'SE',
      dataNascimento: '1980-02-12',
      id: 3,
    };

    service.excluirAtleta(atleta).subscribe((result) => {
      expect(result).toEqual(atleta);
    });

    const requisicao = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta/3',
    );

    expect(requisicao.request.method).toBe('DELETE');

    requisicao.flush(atleta);
  });

  it('resultado esperado ao alterar atleta', () => {
    const atleta: Atleta = {
      nome: 'Maria',
      cpf: 78945612300,
      sexo: '',
      cep: 49001456,
      ruaLogradouro: 'Rua Capela',
      bairro: 'Centro',
      cidade: 'Aracaju',
      uf: 'SE',
      dataNascimento: '1980-02-12',
      id: 3,
    };

    service.alterarAtleta(atleta).subscribe((result) => {
      expect(result).toEqual(atleta);
    });

    const requisicao = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/atleta/3',
    );

    expect(requisicao.request.method).toBe('PUT');

    requisicao.flush(atleta);
  });
});
