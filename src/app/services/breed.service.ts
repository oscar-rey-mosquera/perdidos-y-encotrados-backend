import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Breed, Filter, PaginatedResponse, Specie} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class BreedService {

  constructor(private http: HttpClient) { }

  getBreeds(filter: Filter): Observable<PaginatedResponse<Breed>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`breeds?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<Breed>({
          items: plainToInstance(Breed, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
