import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Corridas } from '../../models/corrida';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CorridaService {
  constructor(private http: HttpClient) {}

  //salvar corridas
  salvarCorridas(corridas: Corridas): Observable<Corridas> {
    const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida`;

    return this.http.post<Corridas>(urlApi, corridas);
  }
  //listar todas as corridas
  listarCorridas(): Observable<Corridas[]> {
    const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida`;

    return this.http.get<Corridas[]>(urlApi);
  }
  //listar uma corrida
  listarCorrida(idcorridas: number): Observable<Corridas> {
    const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida/${idcorridas}`;

    return this.http.get<Corridas>(urlApi);
  }
  //excluir uma corrida
  excluirCorrida(idcorridas: number): Observable<Corridas> {
    const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida/${idcorridas}`;

    return this.http.delete<Corridas>(urlApi);
  }
  //alterar corrida
  alterarCorrida(corridas: Corridas): Observable<Corridas> {
    const urlApi = `https://6a7f6d923183f5fd884b1a61.mockapi.io/esportearlivre/corrida`;

    return this.http.put<Corridas>(urlApi, corridas);
  }
}
