import { IonicModule } from '@ionic/angular';
import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ReportarAnimalPerdidoPage} from './reportar-animal-perdido.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { ReportarAnimalPerdidoRoutingModule } from './reportar-animal-perdido-routing.module';
import {SharedModule} from "../components/shared/shared.module";
import {ReportarAnimalPerdidoModule} from "../components/reportar-animal-perdido/reportar-animal-perdido.module";
import {PreviewComponent} from "../components/reportar-animal-perdido/preview/preview.component";

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    ReportarAnimalPerdidoRoutingModule,
    SharedModule,
    NgOptimizedImage,
    ReactiveFormsModule,
    ReportarAnimalPerdidoModule,
    PreviewComponent
  ],
  declarations: [ReportarAnimalPerdidoPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ReportarAnimalPerdidoPageModule {}
