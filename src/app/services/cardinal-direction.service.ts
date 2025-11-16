import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Breed, CardinalDirection, Filter, PaginatedResponse, Specie, TypeTrack} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class CardinalDirectionService {

  constructor(private http: HttpClient) { }

  getCardinalDirections(filter: Filter): Observable<PaginatedResponse<CardinalDirection>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`cardinal-directions?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<CardinalDirection>({
          items: plainToInstance(CardinalDirection, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
