import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {Filter, PaginatedResponse} from "../../../models";
import {NgForOf, NgIf} from "@angular/common";


 interface Item {
  text: string;
  value: string;
}

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  imports: [
    IonicModule,
    NgIf,
    NgForOf
  ]
})
export class SelectComponent implements OnInit {

  @Input() items: Item[] = [];
  @Input() selectedItems: any[] = [];
  @Input() title = 'Select Items';
  @Input() max : number = 1;

  @Input() service: any;
  @Input() methodService: string = 'select';
  @Input() filter: Filter = new Filter({page : 1});
  @Input() labelTextMethod: string = 'select';

  @Output() selectionChange = new EventEmitter<any[]>();

  filteredItems: PaginatedResponse<any> = new PaginatedResponse({});
  workingSelectedValues: any[] = [];
  isLoading : boolean = true;

  ngOnInit() {
    this.workingSelectedValues = [...this.selectedItems];
    this.loadData()
  }

  loadData () {
    this.isLoading = true;
    this.service[this.methodService](this.filter).subscribe({
      next: (response: any) => {
        this.filteredItems = response;
      },
      error: (err: any) => {
        console.error('Error loading reports:', err);
        this.isLoading = false;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
}



  searchbarInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.filterList(inputElement.value);
  }

  /**
   * Update the rendered view with
   * the provided search query. If no
   * query is provided, all data
   * will be rendered.
   */
  filterList(searchQuery: string | undefined) {
     this.filter.search = searchQuery ?? '';
     this.loadData()
  }

  isChecked(value: any): boolean {
    return !!this.workingSelectedValues.find((item) => item.id === value.id);
  }

  lockCheckbox(value : any) : boolean {
    return !this.isChecked(value) && this.workingSelectedValues.length >= this.max;
  }

  checkboxChange(event: CustomEvent<{ checked: boolean; value: any }>) {
    const { checked, value } = event.detail;

    if (checked) {
      this.workingSelectedValues = [...this.workingSelectedValues, value];
    } else {
      this.workingSelectedValues = this.workingSelectedValues.filter((item) => item?.id !== value?.id);
    }

    this.selectionChange.emit(this.workingSelectedValues);
  }


}
