import {Component, OnDestroy, OnInit} from '@angular/core';
import {Filter, PaginatedResponse, Report} from "../models";
import {ReportService} from "../services";
import {BehaviorSubject} from "rxjs";
import {InfiniteScrollCustomEvent} from "@ionic/angular";

@Component({
  selector: 'app-animales-encontrados',
  templateUrl: 'animales-encontrados.page.html',
  styleUrls: ['animales-encontrados.page.scss'],
  standalone: false,
})
export class AnimalesEncontradosPage implements OnInit, OnDestroy {


  filter$ = new BehaviorSubject<Filter>(new Filter({
    status : 3
  }));

  isLoading = false;

  paginateResponseReports? : PaginatedResponse<Report>;


  constructor(
    private reportService : ReportService,
  ) {

  }



  ngOnInit() {
    this.filter$.subscribe(filter => {
      this.loadReports(filter);
    });
  }


  loadReports(filter: Filter) {
    if (this.isLoading) return;

    this.isLoading = true;
    this.reportService.getReports(filter).subscribe({
      next: (response) => {
        this.paginateResponseReports = response;
      },
      error: (err) => {
        console.error('Error loading reports:', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  onIonInfinite(event: InfiniteScrollCustomEvent) {
    if (!this.paginateResponseReports?.hasNextPage) {
      event.target.complete();
      return;
    }

    const filter = this.filter$.getValue();
    filter.nextPage()
    this.reportService.getReports(filter).subscribe({
      next: (response) => {
        this.paginateResponseReports?.appendFrom(response);
        event.target.complete();
      },
      error: (err) => {
        console.error('Error loading reports:', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  updateFilter(changes: Partial<Filter>) {
    const currentFilter = this.filter$.getValue();
    const updatedFilter = new Filter({ ...currentFilter, ...changes });
    this.filter$.next(updatedFilter);
  }

  search(e: Event) {
    const target = e.target as HTMLIonSearchbarElement;
    this.updateFilter({search : target.value as string, page : 1});
  }


  handleRefresh(event: CustomEvent) {
    if (this.isLoading) {
      (event.target as HTMLIonRefresherElement).complete();
      return;
    }

    const filter = this.filter$.getValue();
    filter.page = 1
    this.updateFilter(filter);
    setTimeout(() => {
      // Any calls to load data go here
      (event.target as HTMLIonRefresherElement).complete();
    }, 1000);
  }

  ngOnDestroy(): void {
    this.filter$.unsubscribe();
  }




}
