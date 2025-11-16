import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Breed, Filter, PaginatedResponse, Location} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  constructor(private http: HttpClient) { }

  getLocations(filter: Filter): Observable<PaginatedResponse<Location>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`locations?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<Location>({
          items: plainToInstance(Location, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
