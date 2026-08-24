import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Corridas } from '../../models/corrida';
import { CorridaService } from '../../service/corrida/corrida-service';

@Component({
  selector: 'app-inscricao-corrida',
  imports: [FormsModule],
  templateUrl: './inscricao-corrida.html',
  styleUrl: './inscricao-corrida.css',
})
export class InscricaoCorrida {
  corridaSelecionada: Corridas | null = null;

  atletaSelecionado: string = '';
  cpf: string = '';
  distanciaSelecionada: string = '';
  camiseta: string = '';
  categoria: string = '';
  termosAceitos: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private corridaService: CorridaService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.buscarCorrida(id);
    }
  }

  buscarCorrida(id: number): void {
    this.corridaService.listarCorrida(id).subscribe({
      next: (dados) => {
        this.corridaSelecionada = dados;
        console.log('Corrida selecionada:', dados);
      },

      error: (erro) => {
        console.log('Erro ao buscar a corrida:', erro);
      },
    });
  }

  finalizarInscricao(): void {
    console.log('Atleta:', this.atletaSelecionado);
    console.log('CPF:', this.cpf);
    console.log('Corrida:', this.corridaSelecionada);
    console.log('Distância:', this.distanciaSelecionada);
    console.log('Camiseta:', this.camiseta);
    console.log('Categoria:', this.categoria);
    console.log('Termos aceitos:', this.termosAceitos);
  }
}
