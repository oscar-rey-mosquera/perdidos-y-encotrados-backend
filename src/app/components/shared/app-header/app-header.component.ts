import {Component, Input} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import { Location } from '@angular/common';

@Component({
  selector: 'app-header-service',
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.scss'],
  imports: [
    IonicModule
  ]
})
export class AppHeaderComponent   {

  @Input() title: string = '';

  constructor(
    private location: Location
  ) { }

  goBack() {
    this.location.back();
  }



}
