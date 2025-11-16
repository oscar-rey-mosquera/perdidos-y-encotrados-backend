import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Breed, Filter, PaginatedResponse, Specie, TypeTrack} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class TypeTrackService {

  constructor(private http: HttpClient) { }

  getTypeTracks(filter: Filter): Observable<PaginatedResponse<TypeTrack>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`type-tracks?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<TypeTrack>({
          items: plainToInstance(TypeTrack, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
