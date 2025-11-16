import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {AppHeaderComponent} from "./app-header/app-header.component";
import {ReportSkeletonLoaderComponent} from "./report-skeleton-loader/report-skeleton-loader.component";
import {NoDataComponent} from "./no-data/no-data.component";
import {SelectComponent} from "./select/select.component";
import {AddressComponent} from "./address/address.component";
import {SelectRemoteComponent} from "./select-remote/select-remote.component";
import {MapComponent} from "./map/map.component";
import {DbTapComponent} from "./db-tap/db-tap.component";


@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    AppHeaderComponent,
    ReportSkeletonLoaderComponent,
    NoDataComponent,
    SelectComponent,
    AddressComponent,
    SelectRemoteComponent,
    MapComponent,
    DbTapComponent
  ],
  exports: [
    AppHeaderComponent,
    ReportSkeletonLoaderComponent,
    NoDataComponent,
    SelectComponent,
    AddressComponent,
    SelectRemoteComponent,
    MapComponent,
    DbTapComponent
  ]
})
export class SharedModule { }
