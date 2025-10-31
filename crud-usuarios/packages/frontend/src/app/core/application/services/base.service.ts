/**
 * Base Service
 * 
 * Classe base para todos os serviços de aplicação
 */

import { Observable, BehaviorSubject } from 'rxjs';

export interface LoadingState {
  readonly isLoading: boolean;
  readonly error: string | null;
}

export abstract class BaseService {
  private readonly loadingSubject = new BehaviorSubject<LoadingState>({
    isLoading: false,
    error: null,
  });

  readonly loading$: Observable<LoadingState> = this.loadingSubject.asObservable();

  protected setLoading(isLoading: boolean): void {
    this.loadingSubject.next({
      isLoading,
      error: null,
    });
  }

  protected setError(error: string): void {
    this.loadingSubject.next({
      isLoading: false,
      error,
    });
  }

  protected clearError(): void {
    this.loadingSubject.next({
      isLoading: this.loadingSubject.value.isLoading,
      error: null,
    });
  }
}
