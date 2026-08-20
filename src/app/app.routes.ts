import { Routes } from '@angular/router';
import { HomeComponent } from './component/home-component/home-component';
import { AtletaComponent } from './component/atleta-component/atleta-component';
import { Cadastrarcorrida } from './component/cadastrarcorrida/cadastrarcorrida';
import { Component } from '@angular/compiler';
import { ListarCorridas } from './listarcorrida/component/listarcorridas';
import { Listaatletas } from './listaatletas/listaatletas';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'cadastroatleta',
    component: AtletaComponent,
  },
  {
    path: 'cadastrarcorrida',
    component: Cadastrarcorrida,
  },
  {
    path: 'listaatletas',
    component: Listaatletas,
  },
  {
    path: 'listarcorridas',
    component: ListarCorridas
  },
];
