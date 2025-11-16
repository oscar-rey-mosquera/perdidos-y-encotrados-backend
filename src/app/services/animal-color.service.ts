import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Breed, Color, Filter, PaginatedResponse, Specie} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class AnimalColorService {

  constructor(private http: HttpClient) { }

  getColors(filter: Filter): Observable<PaginatedResponse<Color>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`animal-colors?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<Color>({
          items: plainToInstance(Color, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
