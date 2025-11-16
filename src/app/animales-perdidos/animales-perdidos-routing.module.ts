import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnimalesPerdidosPage } from './animales-perdidos.page';

const routes: Routes = [
  {
    path: '',
    component: AnimalesPerdidosPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AnimalesPerdidosRoutingModule {}
