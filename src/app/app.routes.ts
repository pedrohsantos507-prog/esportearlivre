import { Routes } from '@angular/router';
import { HomeComponent } from './component/home-component/home-component';
import { AtletaComponent } from './component/atleta-component/atleta-component';
import { cadastrarCorrida } from './component/cadastrarcorrida/cadastrarcorrida';
import { ListaCorridas } from './component/listarcorrida/component/listacorridas';
import { Listaatletas } from './component/listaatletas/listaatletas';
import { InscricaoCorrida } from './component/inscricao-corrida/inscricao-corrida';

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
    component: cadastrarCorrida,
  },
  {
    path: 'listaatletas',
    component: Listaatletas,
  },
  {
    path: 'listacorridas',
    component: ListaCorridas,
  },
  {
    path: 'inscricao-corrida/:id',
    component: InscricaoCorrida,
  },
];
