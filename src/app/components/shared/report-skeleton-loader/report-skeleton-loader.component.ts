import {Component, OnInit, Input} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {NgForOf} from "@angular/common";

@Component({
  selector: 'app-report-skeleton-loader',
  templateUrl: './report-skeleton-loader.component.html',
  styleUrls: ['./report-skeleton-loader.component.scss'],
  imports: [
    IonicModule,
    NgForOf
  ]
})
export class ReportSkeletonLoaderComponent  implements OnInit {

  constructor() { }

  @Input() repeat: number = 1;
  repeatArray: number[] = [];

  ngOnInit() {
    this.repeatArray = Array(this.repeat).fill(0);
  }

}
