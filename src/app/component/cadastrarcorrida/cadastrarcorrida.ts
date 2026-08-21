import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Corridas } from '../../models/corrida';
import { CorridaService } from '../../service/corrida/corrida-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-cadastrarcorrida',
  imports: [FormsModule],
  templateUrl: './cadastrarcorrida.html',
  styleUrl: './cadastrarcorrida.css',
})
export class cadastrarCorrida {
  id = 0;
  descricao_corrida: string = '';
  data_corrida: string = '';

  distancia5km: boolean = false;
  distancia15km: boolean = false;
  distancia25km: boolean = false;

  idCorrida = 0;
  editar = false;

  constructor(
    private corridaService: CorridaService,
    private activeRoute: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.idCorrida = Number(this.activeRoute.snapshot.paramMap.get('id'));

    if (this.idCorrida > 0) {
      this.editar = true;
      this.carregaDados(this.idCorrida);
    }
  }

  //FUNÇÃO PARA CADASTRAR E ALTERAR
  cadastrarCorrida() {
    const corrida = new Corridas();
    corrida.descricao_corrida = this.descricao_corrida;
    corrida.data_corrida = this.data_corrida;
    corrida.distancia5km = this.distancia5km;
    corrida.distancia15km = this.distancia15km;
    corrida.distancia25km = this.distancia25km;

    if (this.editar) {
      corrida.id = this.idCorrida;

      this.corridaService.alterarCorrida(corrida).subscribe({
        next: (respostaAPI) => {
          return respostaAPI;
        },
        error: (msgErro) => {
          return msgErro;
        },
      });
    } else {
      this.corridaService.salvarCorridas(corrida).subscribe({
        next: (respostaAPI) => {
          return respostaAPI;
        },
        error: (msgErro) => {
          return msgErro;
        },
      });
    }

    this.limparAtributos();
  }

  carregaDados(idCorrida: number) {
    this.corridaService.listarCorrida(idCorrida).subscribe({
      next: (dadosCorrida) => {
        this.descricao_corrida = dadosCorrida.descricao_corrida;
        this.data_corrida = dadosCorrida.data_corrida;
        this.distancia5km = dadosCorrida.distancia5km;
        this.distancia15km = dadosCorrida.distancia15km;
        this.distancia25km = dadosCorrida.distancia25km;

        this.cdr.detectChanges();
      },
      error: (msgErro) => {
        return msgErro;
      },
    });
  }

  //LIMPAR OS ATRIBUTOS
  limparAtributos() {
    this.descricao_corrida = '';
    this.data_corrida = '';
    this.distancia5km = false;
    this.distancia15km = false;
    this.distancia25km = false;
  }
}
