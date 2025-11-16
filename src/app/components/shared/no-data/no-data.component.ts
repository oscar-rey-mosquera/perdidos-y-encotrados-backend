import {Component, OnInit, Input} from '@angular/core';
import {IonicModule} from "@ionic/angular";

@Component({
  selector: 'app-no-data',
  templateUrl: './no-data.component.html',
  styleUrls: ['./no-data.component.scss'],
  imports: [
    IonicModule
  ]
})
export class NoDataComponent {

  @Input() message: string = 'No hay datos disponibles';
  @Input() icon: string = 'alert-circle-outline';

  constructor() { }




}
