import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {AnimalesVistosPage} from './animales-vistos.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { AnimalesVistosRoutingModule } from './animales-vistos-routing.module';
import {AppHeaderComponent} from "../components/home/app-header/app-header.component";
import {SharedModule} from "../components/shared/shared.module";

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    AnimalesVistosRoutingModule,
    AppHeaderComponent,
    SharedModule
  ],
  declarations: [AnimalesVistosPage]
})
export class AnimalesVistosPageModule {}
