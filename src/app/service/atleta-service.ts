import { Injectable } from '@angular/core';
import { Atleta } from '../models/atleta';

@Injectable({
  providedIn: 'root',
})
export class AtletaService {
  private atletas: Atleta[] = [];

  adicionar(atleta: Atleta) {
    //armengue para gerar o id
    atleta.id = this.atletas.length + 1;

    this.atletas.push(atleta);
  }
  listar() {
    console.table(this.atletas);
    return this.atletas;
  }
  private localizarAtleta(idAtleta: number) {
    return this.atletas.findIndex(elem => elem.id === idAtleta);
  }

  removeEventListener(posicaoArray: number) {
    this.atletas.splice(1, posicaoArray);
  }
  alterar(atleta: Atleta) {
    let posArray = this.localizarAtleta(atleta.id);

    if (posArray >= 0) {
      this.atletas[posArray] = atleta;
    }
  }
}
