import {Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, Input, Output} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {Report} from "../../../models";
import {DatePipe, NgForOf, NgIf} from "@angular/common";
import type { OverlayEventDetail } from '@ionic/core';

@Component({
  selector: 'app-preview',
  templateUrl: './preview.component.html',
  styleUrls: ['./preview.component.scss'],
  imports: [
    IonicModule,
    DatePipe,
    NgForOf
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PreviewComponent {

  @Output() closing = new EventEmitter<void>();
  @Input() report: Report = new Report();

  public alertButtons = [
    {
      text: 'Cancelar',
      role: 'cancel',
      handler: () => {
        console.log('Alert canceled');
      },
    },
    {
      text: 'Confirmar',
      role: 'confirm',
      handler: () => {
        console.log('Alert confirmed');
      },
    },
  ];


  constructor() { }


  emitClosing() {
    this.closing.emit();
  }

  setResult(event: CustomEvent<OverlayEventDetail>) {
    console.log(`Dismissed with role: ${event.detail.role}`);
  }

}
