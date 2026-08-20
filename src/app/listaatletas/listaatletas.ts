import { Component } from '@angular/core';
import { AtletaService } from '../service/atleta-service';
@Component({
  selector: 'app-listaatletas',
  imports: [AtletaService],
  templateUrl: './listaatletas.html',
  styleUrl: './listaatletas.css',
})
export class Listaatletas {}
