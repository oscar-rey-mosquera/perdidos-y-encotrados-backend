import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {AnimalesEncontradosPage} from './animales-encontrados.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { AnimalesEncontradosRoutingModule } from './animales-encontrados-routing.module';
import {AppHeaderComponent} from "../components/home/app-header/app-header.component";
import {SharedModule} from "../components/shared/shared.module";

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    AnimalesEncontradosRoutingModule,
    AppHeaderComponent,
    SharedModule
  ],
  declarations: [AnimalesEncontradosPage]
})
export class AnimalesEncontradosPageModule {}
