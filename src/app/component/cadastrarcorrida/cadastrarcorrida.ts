import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cadastrarcorrida',
  imports: [FormsModule],
  templateUrl: './cadastrarcorrida.html',
  styleUrl: './cadastrarcorrida.css',
})
export class Cadastrarcorrida {
  descricaoCorrida: string = '';
  data: string = '';

  distancia5km: boolean = false;
  distancia10km: boolean = false;
  distancia25km: boolean = false;

  cadastrarCorrida() {
    console.log('Descrição:', this.descricaoCorrida);
    console.log('Data:', this.data);

    console.log('5km:', this.distancia5km);
    console.log('10km:', this.distancia10km);
    console.log('25km:', this.distancia25km);
  }
}
