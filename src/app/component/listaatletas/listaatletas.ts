import { Component, signal } from '@angular/core';
import { AtletaService } from '../../service/atleta-service';
import { Atleta } from '../../models/atleta';
import { DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-atleta-lista',
  imports: [DecimalPipe],
  templateUrl: './listaatletas.html',
  styleUrl: './listaatletas.css',
})
export class Listaatletas {
  //DECLARAÇÃO ARRAY DO TIPO PESSOA
  //listaAtletas: Atleta[] = []
  Listaatletas = signal<Atleta[]>([]);

  //DECLARAÇÃO CONSTRUTOR
  constructor(
    private router: Router,
    private http: AtletaService,
  ) {}

  //EXECUTAR INSTRUÇÕES AO CARREGAR CRIAR O COMPONENTE
  ngOnInit() {
    this.listarAtletas();
  }
  //CALCULAR IDADE
  calcularIdade(data_nascimento: string) {
    return this.http.calcularIdade(data_nascimento);
  }
  //CALCULAR IMC
  calcularIMC(atleta :Atleta) {
      console.log('Atleta:', atleta);
      console.log('Peso:', atleta.peso);
      console.log('Altura:', atleta.altura);
    
      return this.http.calcularIMC(atleta);
    }
  

  calcularSituacaoIMC(atleta: Atleta) {
    const imc = this.http.calcularIMC(atleta);
    return this.http.situacaoIMC(imc);
  }

  //LISTAR OS ATLETAS
  listarAtletas() {
    this.http.listarAtletas().subscribe({
      next: (dados) => {
        //this.listaAtletas = [...dados].sort((a, b) => a.nome.localeCompare(b.nome))
        this.Listaatletas.set([...dados].sort((a, b) => a.nome.localeCompare(b.nome)));
      },
      error: (msgErro) => {
        console.log('Erro ao cadastrar  o atleta ', msgErro);
      },
    });
  }
  //calcular a altura 




  //EXCLUIR ATLETA
  excluirAtleta(atleta: Atleta) {
    if (confirm(`Deseja excluir ${atleta.nome} da competição? `)) {
      this.http.excluirAtleta(atleta).subscribe({
        next: (dados) => {
          this.Listaatletas.update((elem) => elem.filter((a) => a.id !== atleta.id));

          console.log('Atleta excluído com Sucesso ', dados);
        },
        error: (msgErro) => {
          console.log('Erro ao Excluir  o atleta ', msgErro);
        },
      });
    }
  }

  //ALTERAR DADOS
  buscarPessoa(idAtleta: Atleta) {
    this.router.navigate(['/cadastroatleta', idAtleta]);
  }
}
