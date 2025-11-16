import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Filter, Gender, PaginatedResponse, Specie} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class GenderAnimalService {

  constructor(private http: HttpClient) { }

  getGenders(filter: Filter): Observable<PaginatedResponse<Gender>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`gender-animals?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<Gender>({
          items: plainToInstance(Gender, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
