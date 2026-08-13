import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-atleta-component',
  imports: [FormsModule],
  templateUrl: './atleta-component.html',
  styleUrl: './atleta-component.css',
})
export class AtletaComponent {
  //declaração dos atributos do componente
  nome = '';
  cpf = '';
  sexo = '';
  cep = '';
  ruaLogradouro = '';
  bairro = '';
  cidade = '';
  uf = '';

  //declaração de funções
  exibeDados() {
    console.log(this.nome, this.cpf, this.sexo, this.ruaLogradouro, this.bairro, this.cidade);
  }
}
