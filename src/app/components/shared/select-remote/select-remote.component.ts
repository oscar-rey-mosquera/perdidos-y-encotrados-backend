import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {SelectComponent} from "../select/select.component";
import {FormsModule} from "@angular/forms";
import {IonicModule} from "@ionic/angular";
import {NgClass, NgForOf, NgIf} from "@angular/common";
import {Filter} from "../../../models";

@Component({
  selector: 'app-select-remote',
  templateUrl: './select-remote.component.html',
  styleUrls: ['./select-remote.component.scss'],
  imports: [
    SelectComponent,
    FormsModule,
    IonicModule,
    NgIf,
    NgForOf,
    NgClass
  ]
})
export class SelectRemoteComponent implements OnInit {
  @Input() searchPlaceholder = 'Select Items';
  @Input() placeholder = 'Select Items';
  @Input() max : number = 1;
  @Input() errorText? : string|null;

  @Input() service: any;
  @Input() methodService: string = 'select';

  @Input() filter: Filter = new Filter({page : 1});

  @Output() selectionChange = new EventEmitter<any[]>();

  @Input() selectedItems: any[] = [];

  @Input() labelTextMethod : string ="labelText"

  id : string = `select-remote-${Math.floor(Math.random() * 10000)}`;

  workingSelectedValues: any[] = [];

  constructor() { }

  emitSelectionChange(event : any[]) {
    this.workingSelectedValues = event;
    this.selectionChange.emit(event);
  }

  ngOnInit(): void {
    this.workingSelectedValues = [...this.selectedItems];
  }

  hasItems (): boolean {
    return this.workingSelectedValues.length > 0;
  }




}
