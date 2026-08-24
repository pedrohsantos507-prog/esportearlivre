import { Component, signal } from '@angular/core';
import { Corridas  } from '../../../models/corrida';
import { Router } from '@angular/router';
import { CorridaService } from '../../../service/corrida/corrida-service';

@Component({
  selector: 'app-lista-corridas',
  imports: [],
  templateUrl: './listacorridas.html',
  styleUrl: './listacorridas.css',
})
export class ListaCorridas {
  listaCorridas = signal<Corridas[]>([]);

  //DECLARAÇÃO CONSTRUTOR
  constructor(
    private router: Router,
    private http: CorridaService,
  ) {}
  //inscrição de corridas
  inscrever(corrida: Corridas) {
    this.router.navigate(['/inscricao-corrida', corrida.id]);
  }

  //EXECUTAR INSTRUÇÕES AO CARREGAR O COMPONENTE
  ngOnInit() {
    this.listarcorridas();
  }

  //listar as corridas
  listarcorridas() {
    this.http.listarCorridas().subscribe({
      next: (dados) => {
        //this.listaCorridas = [...dados].sort((a, b) => a.nome.localeCompare(b.nome))
        this.listaCorridas.set([...dados]);
      },
      error: (msgErro) => {
        console.log('Erro ao cadastrar a corrida ', msgErro);
      },
    });
  }

  //excluir corrida
  excluir(corrida: Corridas) {
    if (confirm(`Deseja excluir ${corrida.descricao_corrida} da competição? `)) {
      this.http.excluirCorrida(corrida.id).subscribe({
        next: (dados) => {
          this.listarcorridas();

          console.log('corrida excluída com Sucesso ', dados);
        },
        error: (msgErro) => {
          console.log('Erro ao Excluir a corrida ', msgErro);
        },
      });
    }
  }

  //ALTERAR DADOS
  buscarCorridas(idcorridas: Corridas) {
    this.router.navigate(['/cadastrocorridas', idcorridas]);
  }
}
