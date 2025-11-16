import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import { map } from 'rxjs/operators';
import {Filter, LifeStage, PaginatedResponse, Specie} from "../models";
import {plainToInstance} from "class-transformer";

@Injectable({
  providedIn: 'root'
})
export class LifeStageService {

  constructor(private http: HttpClient) { }

  getLifeStages(filter: Filter): Observable<PaginatedResponse<LifeStage>> {
    const query = filter.toQueryParams();

    return this.http.get<any>(`life-stages?${query}`).pipe(
      map((response) => {
        return new PaginatedResponse<LifeStage>({
          items: plainToInstance(LifeStage, response.data as Object[]),
          currentPage: response.current_page,
          lastPage: response.last_page,
          perPage: response.per_page,
          total: response.total,
        });
      })
    );
  }
}
