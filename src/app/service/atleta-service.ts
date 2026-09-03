import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Atleta } from '../models/atleta';

@Injectable({
  providedIn: 'root',
})
export class AtletaService {
  //DECLARAÇÃO CONSTRUTOR
  constructor(private http: HttpClient) {}

  //ADICIONAR NA API
  adicionarAtleta(atleta: Atleta): Observable<Atleta> {
    const urlApi = `http://127.0.0.1:8000/pessoa/`;

    return this.http.post<Atleta>(urlApi, atleta);
  }

  //LISTAR ATLETAS NA API
  listarAtletas(): Observable<Atleta[]> {
    const urlApi = `http://127.0.0.1:8000/pessoa/`;

    return this.http.get<Atleta[]>(urlApi);
  }

  //calculo IMC
  calcularIMC(atleta: Atleta) {
    const alturaMetros = atleta.altura / 100
    return atleta.peso / (alturaMetros * alturaMetros);
  }

  //situação IMC
  situacaoIMC(imc: number) {
    let situacao = '';

    if (imc <= 18.5) {
      situacao = 'Abaixo do peso';
    } else if (imc <= 24.9) {
      situacao = 'Normal';
    } else if (imc <= 29.9) {
      situacao = 'Sobrepeso';
    } else if (imc <= 34.9) {
      situacao = 'Obesidade I';
    } else if (imc <= 39.9) {
      situacao = 'Obesidade II (Severa)';
    } else {
      situacao = 'Obesidade III (Mórbida)';
    }
    return situacao;
  }

  //calcular idade dos atletas
  calcularIdade(data_nascimento: string): number {
    const hoje = new Date();
    const nascimento = new Date(data_nascimento);

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    const mesAtual = hoje.getMonth();
    const mesNascimento = nascimento.getMonth();

    if (
      mesAtual < mesNascimento ||
      (mesAtual === mesNascimento && hoje.getDate() < nascimento.getDate())
    ) {
      idade--;
    }
    return idade;
  }
  //LISTAR ATLETA
  listarAtleta(idAtleta: number): Observable<Atleta> {
    const urlApi = `http://127.0.0.1:8000/pessoa/${idAtleta}`;

    return this.http.get<Atleta>(urlApi);
  }

  //EXCLUIR NA API
  excluirAtleta(atleta: Atleta): Observable<Atleta> {
    const urlApi = `http://127.0.0.1:8000/pessoa/${atleta.id}`;

    return this.http.delete<Atleta>(urlApi);
  }

  //ALTERAR NA API
  alterarAtleta(atleta: Atleta): Observable<Atleta> {
    const urlApi = `http://127.0.0.1:8000/pessoa/${atleta.id}`;

    return this.http.put<Atleta>(urlApi, atleta);
  }
}
