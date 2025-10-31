/**
 * HTTP Implementation using Angular HttpClient
 */

import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpPort, HttpOptions } from '../../application/ports/http.port';

@Injectable({
  providedIn: 'root',
})
export class HttpAdapter implements HttpPort {
  private readonly http = inject(HttpClient);

  get<T>(url: string, options?: HttpOptions): Observable<T> {
    return this.http.get<T>(url, this.buildOptions(options));
  }

  post<T>(url: string, body: unknown, options?: HttpOptions): Observable<T> {
    return this.http.post<T>(url, body, this.buildOptions(options));
  }

  put<T>(url: string, body: unknown, options?: HttpOptions): Observable<T> {
    return this.http.put<T>(url, body, this.buildOptions(options));
  }

  patch<T>(url: string, body: unknown, options?: HttpOptions): Observable<T> {
    return this.http.patch<T>(url, body, this.buildOptions(options));
  }

  delete<T>(url: string, options?: HttpOptions): Observable<T> {
    return this.http.delete<T>(url, this.buildOptions(options));
  }

  private buildOptions(options?: HttpOptions): {
    headers?: HttpHeaders;
    params?: HttpParams;
  } {
    const result: { headers?: HttpHeaders; params?: HttpParams } = {};

    if (options?.headers) {
      result.headers = new HttpHeaders(options.headers);
    }

    if (options?.params) {
      result.params = new HttpParams({ fromObject: options.params });
    }

    return result;
  }
}

// Token de injeção
export const HTTP_PORT = HttpAdapter;
