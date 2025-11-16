import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Filter, PaginatedResponse, Report, TypeIdentification} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class TypeIdentificationService {

  constructor(private http: HttpClient) { }

  getIdentifications(filter: Filter): Observable<PaginatedResponse<TypeIdentification>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`type-animal-identifications?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<TypeIdentification>({
          items: plainToInstance(TypeIdentification, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
