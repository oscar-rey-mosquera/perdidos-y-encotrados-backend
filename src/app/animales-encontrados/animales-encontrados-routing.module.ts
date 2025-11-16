import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnimalesEncontradosPage } from './animales-encontrados.page';

const routes: Routes = [
  {
    path: '',
    component: AnimalesEncontradosPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AnimalesEncontradosRoutingModule {}
