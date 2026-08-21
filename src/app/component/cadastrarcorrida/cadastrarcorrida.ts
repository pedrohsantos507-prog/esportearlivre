import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Atleta } from '../../models/atleta';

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
    const cadastroCorrida = new ();
    cadastroCorrida.descricaoCorrida = this.descricaoCorrida;
    cadastroCorrida.data = this.data;
    cadastroCorrida.distancia5km = this.distancia5km;
    cadastroCorrida.distancia10km = this.distancia10km;
    cadastroCorrida.distancia25km = this.distancia25km;
  }
}
