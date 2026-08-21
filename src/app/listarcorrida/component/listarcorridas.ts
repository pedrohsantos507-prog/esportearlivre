import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Corrida {
  descricaoCorrida: string;
  data: string;
  distanciasDisponiveis: string[];
}

@Component({
  selector: 'app-listarcorridas',
  imports: [FormsModule],
  templateUrl: './listarcorridas.html',
  styleUrl: './listarcorridas.css',
})
export class ListarCorridas {
  listarCorridas: Corrida[] = [
    {
      descricaoCorrida: 'Circuito das Estações - Etapa Verão',
      data: '15/11/2026',
      distanciasDisponiveis: ['5km', '10km'],
    },
    {
      descricaoCorrida: 'Desafio das Montanhas',
      data: '05/12/2026',
      distanciasDisponiveis: ['5km', '10km', '25km'],
    },
  ];
}