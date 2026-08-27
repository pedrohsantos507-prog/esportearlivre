import { TestBed } from '@angular/core/testing';

import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { CorridaService } from '../../service/corrida/corrida-service';

import { Corridas } from '../../models/corrida';

describe('CorridaService', () => {
  let service: CorridaService;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [CorridaService, provideHttpClientTesting()],
    }).compileComponents();

    service = TestBed.inject(CorridaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('resultado esperado ao salvar corrida', () => {
    const corrida: Corridas = {
      id: 1,
      descricao_corrida: 'Corrida Aracaju',
      data_corrida: '2026-09-20',
      distancia5km: true,
      distancia15km: true,
      distancia25km: false,
    };

    service.salvarCorridas(corrida).subscribe((result) => {
      expect(result).toEqual(corrida);
    });

    const requisicao = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida',
    );

    expect(requisicao.request.method).toBe('POST');

    requisicao.flush(corrida);
  });

  it('resultado esperado ao listar corridas', () => {
    const corridas: Corridas[] = [
      {
        id: 1,
        descricao_corrida: 'Corrida Aracaju',
        data_corrida: '2026-09-20',
        distancia5km: true,
        distancia15km: true,
        distancia25km: false,
      },

      {
        id: 2,
        descricao_corrida: 'Corrida Orla',
        data_corrida: '2026-10-10',
        distancia5km: true,
        distancia15km: false,
        distancia25km: true,
      },
    ];

    service.listarCorridas().subscribe((result) => {
      expect(result).toEqual(corridas);
    });

    const requisicao = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida',
    );

    expect(requisicao.request.method).toBe('GET');

    requisicao.flush(corridas);
  });

  it('resultado esperado ao listar uma corrida', () => {
    const corrida: Corridas = {
      id: 1,
      descricao_corrida: 'Corrida Aracaju',
      data_corrida: '2026-09-20',
      distancia5km: true,
      distancia15km: true,
      distancia25km: false,
    };

    service.listarCorrida(1).subscribe((result) => {
      expect(result).toEqual(corrida);
    });

    const requisicao = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida/1',
    );

    expect(requisicao.request.method).toBe('GET');

    requisicao.flush(corrida);
  });

  it('resultado esperado ao excluir uma corrida', () => {
    const corrida: Corridas = {
      id: 1,
      descricao_corrida: 'Corrida Aracaju',
      data_corrida: '2026-09-20',
      distancia5km: true,
      distancia15km: true,
      distancia25km: false,
    };

    service.excluirCorrida(1).subscribe((result) => {
      expect(result).toEqual(corrida);
    });

    const requisicao = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida/1',
    );

    expect(requisicao.request.method).toBe('DELETE');

    requisicao.flush(corrida);
  });

  it('resultado esperado ao alterar uma corrida', () => {
    const corrida: Corridas = {
      id: 1,
      descricao_corrida: 'Corrida Aracaju Atualizada',
      data_corrida: '2026-09-25',
      distancia5km: true,
      distancia15km: false,
      distancia25km: true,
    };

    service.alterarCorrida(corrida).subscribe((result) => {
      expect(result).toEqual(corrida);
    });

    const requisicao = httpMock.expectOne(
      'https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida',
    );

    expect(requisicao.request.method).toBe('PUT');

    requisicao.flush(corrida);
  });
});
