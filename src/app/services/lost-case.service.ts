import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Breed, Filter, LostCase, PaginatedResponse, Specie} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class LostCaseService {

  constructor(private http: HttpClient) { }

  getLostCases(filter: Filter): Observable<PaginatedResponse<LostCase>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`lost-cases?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<LostCase>({
          items: plainToInstance(LostCase, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
