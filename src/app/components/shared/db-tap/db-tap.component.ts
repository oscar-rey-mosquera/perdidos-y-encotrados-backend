import {Component, EventEmitter, Output} from '@angular/core';


@Component({
  selector: 'app-db-tap',
  templateUrl: './db-tap.component.html'
})
export class DbTapComponent   {

  @Output() dbTap: EventEmitter<void> = new EventEmitter<void>();

  private lastTap = 0;

  onTouch(event: TouchEvent) {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - this.lastTap;

    if (tapLength > 0 && tapLength < 300) {
      // Doble toque detectado
      this.onDoubleTap();
    }

    this.lastTap = currentTime;
  }

  onDoubleTap() {
    // Acción al hacer doble tap
    this.dbTap.emit();
  }

}
