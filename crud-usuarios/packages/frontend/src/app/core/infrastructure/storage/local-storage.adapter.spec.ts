/**
 * LocalStorageAdapter Tests
 * 
 * Testes unitários para o adaptador de armazenamento local
 * Seguindo padrão AAA (Arrange, Act, Assert) e princípios F.I.R.S.T
 */

import { TestBed } from '@angular/core/testing';
import { LocalStorageAdapter } from './local-storage.adapter';

describe('LocalStorageAdapter', () => {
  let adapter: LocalStorageAdapter;
  let store: Record<string, string>;

  beforeEach(() => {
    // Arrange - Setup
    store = {};

    // Mock do localStorage
    const mockLocalStorage = {
      getItem: (key: string): string | null => {
        // Retornar undefined se não existir, caso contrário retornar o valor (mesmo que seja string vazia)
        return key in store ? store[key] : null;
      },
      setItem: (key: string, value: string): void => {
        store[key] = value;
      },
      removeItem: (key: string): void => {
        delete store[key];
      },
      clear: (): void => {
        store = {};
      },
      get length(): number {
        return Object.keys(store).length;
      },
      key: (index: number): string | null => {
        const keys = Object.keys(store);
        return keys[index] || null;
      }
    };

    Object.defineProperty(window, 'localStorage', {
      value: mockLocalStorage,
      writable: true,
      configurable: true
    });

    TestBed.configureTestingModule({
      providers: [LocalStorageAdapter]
    });

    adapter = TestBed.inject(LocalStorageAdapter);
  });

  afterEach(() => {
    // Limpar store após cada teste
    store = {};
  });

  describe('get()', () => {
    it('should get string value', () => {
      // Arrange
      const key = 'testKey';
      const value = 'testValue';
      localStorage.setItem(key, value);

      // Act
      const result = adapter.get<string>(key);

      // Assert
      expect(result).toBe(value);
    });

    it('should get object value', () => {
      // Arrange
      const key = 'userKey';
      const value = { id: 1, name: 'Test User' };
      localStorage.setItem(key, JSON.stringify(value));

      // Act
      const result = adapter.get<typeof value>(key);

      // Assert
      expect(result).toEqual(value);
    });

    it('should return null for non-existent key', () => {
      // Arrange
      const key = 'nonExistentKey';

      // Act
      const result = adapter.get<string>(key);

      // Assert
      expect(result).toBeNull();
    });

    it('should handle JSON parsing errors gracefully', () => {
      // Arrange
      const key = 'invalidJSON';
      const invalidJSON = '{invalid json}';
      localStorage.setItem(key, invalidJSON);

      // Act
      const result = adapter.get<string>(key);

      // Assert
      expect(result).toBe(invalidJSON); // Retorna como string
    });

    it('should get array values', () => {
      // Arrange
      const key = 'arrayKey';
      const value = [1, 2, 3, 4, 5];
      localStorage.setItem(key, JSON.stringify(value));

      // Act
      const result = adapter.get<number[]>(key);

      // Assert
      expect(result).toEqual(value);
    });

    it('should get nested object values', () => {
      // Arrange
      const key = 'nestedKey';
      const value = {
        user: {
          profile: {
            name: 'Test',
            age: 30
          }
        }
      };
      localStorage.setItem(key, JSON.stringify(value));

      // Act
      const result = adapter.get<typeof value>(key);

      // Assert
      expect(result).toEqual(value);
    });
  });

  describe('set()', () => {
    it('should set string value', () => {
      // Arrange
      const key = 'testKey';
      const value = 'testValue';

      // Act
      adapter.set(key, value);

      // Assert
      expect(localStorage.getItem(key)).toBe(value);
    });

    it('should set object value', () => {
      // Arrange
      const key = 'userKey';
      const value = { id: 1, name: 'Test User', email: 'test@example.com' };

      // Act
      adapter.set(key, value);

      // Assert
      const stored = localStorage.getItem(key);
      expect(stored).toBe(JSON.stringify(value));
      if (stored) {
        expect(JSON.parse(stored)).toEqual(value);
      }
    });

    it('should set array value', () => {
      // Arrange
      const key = 'arrayKey';
      const value = ['a', 'b', 'c'];

      // Act
      adapter.set(key, value);

      // Assert
      const stored = localStorage.getItem(key);
      if (stored) {
        expect(JSON.parse(stored)).toEqual(value);
      }
    });

    it('should overwrite existing value', () => {
      // Arrange
      const key = 'overwriteKey';
      const oldValue = 'old';
      const newValue = 'new';
      adapter.set(key, oldValue);

      // Act
      adapter.set(key, newValue);

      // Assert
      expect(localStorage.getItem(key)).toBe(newValue);
    });

    it('should set number value', () => {
      // Arrange
      const key = 'numberKey';
      const value = 12345;

      // Act
      adapter.set(key, value);

      // Assert
      const stored = localStorage.getItem(key);
      if (stored) {
        expect(JSON.parse(stored)).toBe(value);
      }
    });

    it('should set boolean value', () => {
      // Arrange
      const key = 'boolKey';
      const value = true;

      // Act
      adapter.set(key, value);

      // Assert
      const stored = localStorage.getItem(key);
      if (stored) {
        expect(JSON.parse(stored)).toBe(value);
      }
    });

    it('should set null value', () => {
      // Arrange
      const key = 'nullKey';
      const value = null;

      // Act
      adapter.set(key, value);

      // Assert
      const stored = localStorage.getItem(key);
      expect(stored).toBe('null');
    });
  });

  describe('remove()', () => {
    it('should remove existing item', () => {
      // Arrange
      const key = 'removeKey';
      adapter.set(key, 'value');
      expect(localStorage.getItem(key)).toBeTruthy();

      // Act
      adapter.remove(key);

      // Assert
      expect(localStorage.getItem(key)).toBeNull();
    });

    it('should not throw when removing non-existent item', () => {
      // Arrange
      const key = 'nonExistentKey';

      // Act & Assert
      expect(() => adapter.remove(key)).not.toThrow();
    });

    it('should only remove specified key', () => {
      // Arrange
      adapter.set('key1', 'value1');
      adapter.set('key2', 'value2');
      adapter.set('key3', 'value3');

      // Act
      adapter.remove('key2');

      // Assert
      expect(adapter.get('key1')).toBe('value1');
      expect(adapter.get('key2')).toBeNull();
      expect(adapter.get('key3')).toBe('value3');
    });
  });

  describe('clear()', () => {
    it('should clear all items', () => {
      // Arrange
      adapter.set('key1', 'value1');
      adapter.set('key2', { data: 'value2' });
      adapter.set('key3', [1, 2, 3]);

      // Act
      adapter.clear();

      // Assert
      expect(adapter.get('key1')).toBeNull();
      expect(adapter.get('key2')).toBeNull();
      expect(adapter.get('key3')).toBeNull();
      expect(localStorage.length).toBe(0);
    });

    it('should work on empty storage', () => {
      // Arrange - Storage vazio

      // Act & Assert
      expect(() => adapter.clear()).not.toThrow();
    });
  });

  describe('F.I.R.S.T Principles', () => {
    it('should be Fast', () => {
      // Arrange
      const start = Date.now();

      // Act
      for (let i = 0; i < 100; i++) {
        adapter.set(`key${i}`, `value${i}`);
        adapter.get(`key${i}`);
      }
      const duration = Date.now() - start;

      // Assert
      expect(duration).toBeLessThan(100);
    });

    it('should be Independent', () => {
      // Arrange
      const key = 'independentKey';
      const value = { independent: true };

      // Act
      adapter.set(key, value);
      const result = adapter.get<typeof value>(key);

      // Assert
      expect(result).toEqual(value);
    });

    it('should be Repeatable', () => {
      // Arrange
      const key = 'repeatableKey';
      const value = 'repeatableValue';

      // Act
      adapter.set(key, value);
      const result1 = adapter.get(key);
      const result2 = adapter.get(key);
      const result3 = adapter.get(key);

      // Assert
      expect(result1).toBe(result2);
      expect(result2).toBe(result3);
    });

    it('should be Self-validating', () => {
      // Arrange
      const key = 'validKey';
      const value = 'validValue';

      // Act
      adapter.set(key, value);

      // Assert
      expect(adapter.get(key)).toBe(value);
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty string key', () => {
      // Arrange
      const key = '';
      const value = 'emptyKeyValue';

      // Act
      adapter.set(key, value);

      // Assert
      expect(adapter.get(key)).toBe(value);
    });

    it('should handle empty string value', () => {
      // Arrange
      const key = 'emptyValueKey';
      const value = '';

      // Act
      adapter.set(key, value);

      // Assert
      expect(adapter.get(key)).toBe(value);
    });

    it('should handle special characters in key', () => {
      // Arrange
      const key = 'key@#$%^&*()';
      const value = 'specialCharsValue';

      // Act
      adapter.set(key, value);

      // Assert
      expect(adapter.get(key)).toBe(value);
    });

    it('should handle unicode characters', () => {
      // Arrange
      const key = '测试键';
      const value = { message: 'Unicode 值 🚀' };

      // Act
      adapter.set(key, value);

      // Assert
      expect(adapter.get<typeof value>(key)).toEqual(value);
    });

    it('should handle very large objects', () => {
      // Arrange
      const key = 'largeObjectKey';
      const value = {
        data: Array(1000).fill(null).map((_, i) => ({
          id: i,
          name: `Item ${i}`,
          value: Math.random()
        }))
      };

      // Act
      adapter.set(key, value);
      const result = adapter.get<typeof value>(key);

      // Assert
      expect(result).toEqual(value);
      expect(result?.data.length).toBe(1000);
    });
  });
});
