import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Filter, PaginatedResponse, Specie} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class SpecieService {

  constructor(private http: HttpClient) { }

  getSpecies(filter: Filter): Observable<PaginatedResponse<Specie>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`species?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<Specie>({
          items: plainToInstance(Specie, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
