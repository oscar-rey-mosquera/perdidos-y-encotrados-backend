import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {AppHeaderComponent} from './app-header/app-header.component';


@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    AppHeaderComponent
  ],
  exports: [
    AppHeaderComponent
  ]
})
export class HomeModule { }
