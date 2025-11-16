import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment'; // para usar apiUrl

@Injectable()
export class CustomHttpInterceptor implements HttpInterceptor {

  private baseUrl = environment.apiUrl;

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (/^http(s)?:\/\//.test(req.url)) {
      return next.handle(req); // Si ya tiene URL completa, no tocamos nada
    }

    const apiReq = req.clone({
      url: `${this.baseUrl}/${req.url}`
    });

    return next.handle(apiReq);
  }
}
