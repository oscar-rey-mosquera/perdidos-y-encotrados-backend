import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Filter, PaginatedResponse, Report} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  constructor(private http: HttpClient) { }

  getReports(filter: Filter): Observable<PaginatedResponse<Report>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`animal-reports?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<Report>({
          items: plainToInstance(Report, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
