import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReportarAnimalPerdidoPage } from './reportar-animal-perdido.page';

const routes: Routes = [
  {
    path: '',
    component: ReportarAnimalPerdidoPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ReportarAnimalPerdidoRoutingModule {}
