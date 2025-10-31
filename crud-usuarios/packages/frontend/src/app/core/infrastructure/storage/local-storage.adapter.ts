/**
 * Storage Implementation using LocalStorage
 */

import { Injectable } from '@angular/core';
import { StoragePort } from '../../application/ports/storage.port';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageAdapter implements StoragePort {
  get<T>(key: string): T | null {
    const item = localStorage.getItem(key);
    // Verificar apenas null, não string vazia
    if (item === null) {
      return null;
    }
    // Se item === '', retornar como string vazia
    if (item === '') {
      return item as T;
    }
    // Tentar parsear JSON
    try {
      return JSON.parse(item) as T;
    } catch {
      return item as T;
    }
  }

  set<T>(key: string, value: T): void {
    const serialized = typeof value === 'string' ? value : JSON.stringify(value);
    localStorage.setItem(key, serialized);
  }

  remove(key: string): void {
    localStorage.removeItem(key);
  }

  clear(): void {
    localStorage.clear();
  }
}

// Token de injeção
export const STORAGE_PORT = LocalStorageAdapter;
