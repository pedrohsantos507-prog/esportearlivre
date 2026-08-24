import { Component, signal } from '@angular/core';
import { AtletaService } from '../../service/atleta-service';
import { Atleta } from '../../models/atleta';
import { Router } from '@angular/router';

@Component({
  selector: 'app-atleta-lista',
  imports: [],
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
  //calcular idade dos atletas
  calcularIdade(dataNascimento: string): number {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);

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
