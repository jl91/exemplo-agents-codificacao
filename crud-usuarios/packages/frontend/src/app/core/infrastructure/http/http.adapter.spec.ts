/**
 * HttpAdapter Tests
 * 
 * Testes unitários para o adaptador HTTP
 * Seguindo padrão AAA (Arrange, Act, Assert) e princípios F.I.R.S.T
 */

import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { HttpAdapter } from './http.adapter';
import { HttpOptions } from '../../application/ports/http.port';

describe('HttpAdapter', () => {
  let adapter: HttpAdapter;
  let httpClientMock: jest.Mocked<HttpClient>;

  beforeEach(() => {
    // Arrange - Setup
    httpClientMock = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      patch: jest.fn(),
      delete: jest.fn(),
    } as unknown as jest.Mocked<HttpClient>;

    TestBed.configureTestingModule({
      providers: [
        HttpAdapter,
        { provide: HttpClient, useValue: httpClientMock }
      ]
    });

    adapter = TestBed.inject(HttpAdapter);
  });

  describe('get()', () => {
    it('should make GET request', (done) => {
      // Arrange
      const url = '/api/users';
      const mockResponse = { id: 1, name: 'Test' };
      httpClientMock.get.mockReturnValue(of(mockResponse));

      // Act
      adapter.get(url).subscribe(result => {
        // Assert
        expect(result).toEqual(mockResponse);
        expect(httpClientMock.get).toHaveBeenCalledWith(url, {});
        done();
      });
    });

    it('should handle GET with headers', (done) => {
      // Arrange
      const url = '/api/users';
      const options: HttpOptions = { headers: { 'Auth': 'token' } };
      httpClientMock.get.mockReturnValue(of({}));

      // Act
      adapter.get(url, options).subscribe(() => {
        // Assert
        expect(httpClientMock.get).toHaveBeenCalledWith(url, expect.objectContaining({ headers: expect.any(Object) }));
        done();
      });
    });

    it('should handle GET errors', (done) => {
      // Arrange
      const error = { status: 404 };
      httpClientMock.get.mockReturnValue(throwError(() => error));

      // Act
      adapter.get('/api/test').subscribe({
        next: () => fail('should fail'),
        error: (err) => {
          expect(err).toEqual(error);
          done();
        }
      });
    });
  });

  describe('post()', () => {
    it('should make POST request', (done) => {
      // Arrange
      const url = '/api/users';
      const body = { name: 'New User' };
      const mockResponse = { id: 1, ...body };
      httpClientMock.post.mockReturnValue(of(mockResponse));

      // Act
      adapter.post(url, body).subscribe(result => {
        // Assert
        expect(result).toEqual(mockResponse);
        expect(httpClientMock.post).toHaveBeenCalledWith(url, body, {});
        done();
      });
    });

    it('should handle POST errors', (done) => {
      // Arrange
      const error = { status: 400 };
      httpClientMock.post.mockReturnValue(throwError(() => error));

      // Act
      adapter.post('/api/test', {}).subscribe({
        next: () => fail('should fail'),
        error: (err) => {
          expect(err).toEqual(error);
          done();
        }
      });
    });
  });

  describe('put()', () => {
    it('should make PUT request', (done) => {
      // Arrange
      const url = '/api/users/1';
      const body = { name: 'Updated' };
      httpClientMock.put.mockReturnValue(of(body));

      // Act
      adapter.put(url, body).subscribe(result => {
        // Assert
        expect(result).toEqual(body);
        expect(httpClientMock.put).toHaveBeenCalledWith(url, body, {});
        done();
      });
    });
  });

  describe('patch()', () => {
    it('should make PATCH request', (done) => {
      // Arrange
      const url = '/api/users/1';
      const body = { email: 'new@test.com' };
      httpClientMock.patch.mockReturnValue(of(body));

      // Act
      adapter.patch(url, body).subscribe(result => {
        // Assert
        expect(result).toEqual(body);
        expect(httpClientMock.patch).toHaveBeenCalledWith(url, body, {});
        done();
      });
    });
  });

  describe('delete()', () => {
    it('should make DELETE request', (done) => {
      // Arrange
      const url = '/api/users/1';
      httpClientMock.delete.mockReturnValue(of({ deleted: true }));

      // Act
      adapter.delete(url).subscribe(result => {
        // Assert
        expect(result).toEqual({ deleted: true });
        expect(httpClientMock.delete).toHaveBeenCalledWith(url, {});
        done();
      });
    });
  });

  describe('buildOptions()', () => {
    it('should build options with headers and params', (done) => {
      // Arrange
      const options: HttpOptions = {
        headers: { 'Content-Type': 'application/json' },
        params: { page: '1' }
      };
      httpClientMock.get.mockReturnValue(of({}));

      // Act
      adapter.get('/api/test', options).subscribe(() => {
        // Assert
        const callArgs = httpClientMock.get.mock.calls[0][1];
        expect(callArgs).toHaveProperty('headers');
        expect(callArgs).toHaveProperty('params');
        done();
      });
    });
  });

  describe('F.I.R.S.T Principles', () => {
    it('should be Fast', (done) => {
      // Arrange
      const start = Date.now();
      httpClientMock.get.mockReturnValue(of({}));

      // Act
      adapter.get('/api/test').subscribe(() => {
        // Assert
        expect(Date.now() - start).toBeLessThan(100);
        done();
      });
    });

    it('should be Independent', (done) => {
      // Arrange
      httpClientMock.post.mockReturnValue(of({ independent: true }));

      // Act
      adapter.post('/api/independent', {}).subscribe(result => {
        // Assert
        expect(result).toEqual({ independent: true });
        done();
      });
    });

    it('should be Repeatable', (done) => {
      // Arrange
      httpClientMock.get.mockReturnValue(of({ value: 1 }));

      // Act
      adapter.get('/api/test').subscribe(r1 => {
        adapter.get('/api/test').subscribe(r2 => {
          // Assert
          expect(r1).toEqual(r2);
          done();
        });
      });
    });
  });
});
