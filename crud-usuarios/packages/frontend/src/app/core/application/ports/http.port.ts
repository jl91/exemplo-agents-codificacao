/**
 * HTTP Port
 * 
 * Interface para comunicação HTTP
 */

import { Observable } from 'rxjs';

export interface HttpPort {
  get<T>(url: string, options?: HttpOptions): Observable<T>;
  post<T>(url: string, body: unknown, options?: HttpOptions): Observable<T>;
  put<T>(url: string, body: unknown, options?: HttpOptions): Observable<T>;
  patch<T>(url: string, body: unknown, options?: HttpOptions): Observable<T>;
  delete<T>(url: string, options?: HttpOptions): Observable<T>;
}

export interface HttpOptions {
  readonly headers?: Record<string, string>;
  readonly params?: Record<string, string>;
}

export interface HttpResponse<T> {
  readonly data: T;
  readonly status: number;
  readonly headers: Record<string, string>;
}
