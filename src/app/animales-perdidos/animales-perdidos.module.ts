import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {AnimalesPerdidosPage} from './animales-perdidos.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { AnimalesPerdidosRoutingModule } from './animales-perdidos-routing.module';
import {AppHeaderComponent} from "../components/home/app-header/app-header.component";
import {SharedModule} from "../components/shared/shared.module";

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    AnimalesPerdidosRoutingModule,
    AppHeaderComponent,
    SharedModule
  ],
  declarations: [AnimalesPerdidosPage]
})
export class AnimalesPerdidosPageModule {}
