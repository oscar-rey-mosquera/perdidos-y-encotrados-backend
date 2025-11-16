import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnimalesVistosPage } from './animales-vistos.page';

const routes: Routes = [
  {
    path: '',
    component: AnimalesVistosPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AnimalesVistosRoutingModule {}
