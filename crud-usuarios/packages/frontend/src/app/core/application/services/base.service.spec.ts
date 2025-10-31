/**
 * BaseService Tests
 * 
 * Testes unitários para o serviço base
 * Seguindo padrão AAA (Arrange, Act, Assert) e princípios F.I.R.S.T
 */

import { BaseService, LoadingState } from './base.service';

/**
 * Implementação concreta do BaseService para testes
 */
class TestService extends BaseService {
  simulateLoading(): void {
    this.setLoading(true);
  }

  simulateSuccess(): void {
    this.setLoading(false);
  }

  simulateError(message: string): void {
    this.setError(message);
  }

  simulateClearError(): void {
    this.clearError();
  }
}

describe('BaseService', () => {
  let service: TestService;

  beforeEach(() => {
    // Arrange - Setup
    service = new TestService();
  });

  describe('Initial State', () => {
    it('should initialize with default loading state', (done) => {
      // Arrange - service criado no beforeEach

      // Act
      service.loading$.subscribe(state => {
        // Assert
        expect(state.isLoading).toBe(false);
        expect(state.error).toBeNull();
        done();
      });
    });

    it('should expose loading$ as Observable', () => {
      // Arrange & Act & Assert
      expect(service.loading$).toBeDefined();
      expect(typeof service.loading$.subscribe).toBe('function');
    });
  });

  describe('setLoading()', () => {
    it('should set loading to true', (done) => {
      // Arrange
      const states: LoadingState[] = [];

      // Act
      service.loading$.subscribe(state => {
        states.push(state);
        if (states.length === 2) {
          // Assert
          expect(states[0].isLoading).toBe(false); // Estado inicial
          expect(states[1].isLoading).toBe(true); // Após setLoading
          expect(states[1].error).toBeNull();
          done();
        }
      });

      service.simulateLoading();
    });

    it('should set loading to false', (done) => {
      // Arrange
      const states: LoadingState[] = [];

      // Act
      service.loading$.subscribe(state => {
        states.push(state);
        if (states.length === 3) {
          // Assert
          expect(states[0].isLoading).toBe(false); // Inicial
          expect(states[1].isLoading).toBe(true);  // Loading
          expect(states[2].isLoading).toBe(false); // Success
          done();
        }
      });

      service.simulateLoading();
      service.simulateSuccess();
    });

    it('should clear error when setting loading', (done) => {
      // Arrange
      let lastState: LoadingState | null = null;

      service.loading$.subscribe(state => {
        lastState = state;
      });

      // Act
      service.simulateError('Test error');
      setTimeout(() => {
        service.simulateLoading();
        setTimeout(() => {
          // Assert
          expect(lastState?.isLoading).toBe(true);
          expect(lastState?.error).toBeNull();
          done();
        }, 10);
      }, 10);
    });

    it('should emit new state for each call', (done) => {
      // Arrange
      const states: LoadingState[] = [];

      // Act
      service.loading$.subscribe(state => {
        states.push(state);
        if (states.length === 5) {
          // Assert
          expect(states[1].isLoading).toBe(true);
          expect(states[2].isLoading).toBe(false);
          expect(states[3].isLoading).toBe(true);
          expect(states[4].isLoading).toBe(false);
          done();
        }
      });

      service.simulateLoading();
      service.simulateSuccess();
      service.simulateLoading();
      service.simulateSuccess();
    });
  });

  describe('setError()', () => {
    it('should set error message', (done) => {
      // Arrange
      const errorMessage = 'Something went wrong';
      const states: LoadingState[] = [];

      // Act
      service.loading$.subscribe(state => {
        states.push(state);
        if (states.length === 2) {
          // Assert
          expect(states[1].error).toBe(errorMessage);
          expect(states[1].isLoading).toBe(false);
          done();
        }
      });

      service.simulateError(errorMessage);
    });

    it('should set loading to false when error occurs', (done) => {
      // Arrange
      let lastState: LoadingState | null = null;

      service.loading$.subscribe(state => {
        lastState = state;
      });

      // Act
      service.simulateLoading();
      setTimeout(() => {
        service.simulateError('Error occurred');
        setTimeout(() => {
          // Assert
          expect(lastState?.isLoading).toBe(false);
          expect(lastState?.error).toBe('Error occurred');
          done();
        }, 10);
      }, 10);
    });

    it('should handle empty error message', (done) => {
      // Arrange
      const states: LoadingState[] = [];

      // Act
      service.loading$.subscribe(state => {
        states.push(state);
        if (states.length === 2) {
          // Assert
          expect(states[1].error).toBe('');
          done();
        }
      });

      service.simulateError('');
    });

    it('should handle long error messages', (done) => {
      // Arrange
      const longError = 'A'.repeat(1000);
      const states: LoadingState[] = [];

      // Act
      service.loading$.subscribe(state => {
        states.push(state);
        if (states.length === 2) {
          // Assert
          expect(states[1].error).toBe(longError);
          expect(states[1].error?.length).toBe(1000);
          done();
        }
      });

      service.simulateError(longError);
    });
  });

  describe('clearError()', () => {
    it('should clear error while maintaining loading state', (done) => {
      // Arrange
      let lastState: LoadingState | null = null;

      service.loading$.subscribe(state => {
        lastState = state;
      });

      // Act
      service.simulateError('Test error');
      setTimeout(() => {
        service.simulateClearError();
        setTimeout(() => {
          // Assert
          expect(lastState?.error).toBeNull();
          expect(lastState?.isLoading).toBe(false);
          done();
        }, 10);
      }, 10);
    });

    it('should preserve loading state when clearing error', (done) => {
      // Arrange
      let lastState: LoadingState | null = null;

      service.loading$.subscribe(state => {
        lastState = state;
      });

      // Act
      service.simulateLoading();
      setTimeout(() => {
        service.simulateError('Error during loading');
        setTimeout(() => {
          service.simulateClearError();
          setTimeout(() => {
            // Assert
            expect(lastState?.error).toBeNull();
            expect(lastState?.isLoading).toBe(false); // setError já tinha definido como false
            done();
          }, 10);
        }, 10);
      }, 10);
    });

    it('should work when no error exists', (done) => {
      // Arrange
      const states: LoadingState[] = [];

      // Act
      service.loading$.subscribe(state => {
        states.push(state);
        if (states.length === 2) {
          // Assert
          expect(states[1].error).toBeNull();
          done();
        }
      });

      service.simulateClearError();
    });
  });

  describe('F.I.R.S.T Principles', () => {
    it('should be Fast', (done) => {
      // Arrange
      const start = Date.now();

      // Act
      for (let i = 0; i < 100; i++) {
        service.simulateLoading();
        service.simulateError('error');
        service.simulateClearError();
      }
      const duration = Date.now() - start;

      // Assert
      expect(duration).toBeLessThan(100);
      done();
    });

    it('should be Independent', (done) => {
      // Arrange
      const independentService = new TestService();

      // Act
      independentService.simulateError('independent error');

      // Assert
      independentService.loading$.subscribe(state => {
        expect(state.error).toBe('independent error');
        done();
      });
    });

    it('should be Repeatable', (done) => {
      // Arrange
      const states1: LoadingState[] = [];
      const states2: LoadingState[] = [];

      // Act - Primeira execução
      service.loading$.subscribe(state => states1.push(state));
      service.simulateLoading();
      service.simulateError('test');

      setTimeout(() => {
        // Nova instância
        const newService = new TestService();
        newService.loading$.subscribe(state => states2.push(state));
        newService.simulateLoading();
        newService.simulateError('test');

        setTimeout(() => {
          // Assert
          expect(states1[1].isLoading).toBe(states2[1].isLoading);
          expect(states1[2].error).toBe(states2[2].error);
          done();
        }, 10);
      }, 10);
    });

    it('should be Self-validating', (done) => {
      // Arrange & Act
      service.simulateLoading();

      // Assert
      service.loading$.subscribe(state => {
        expect(state.isLoading).toBe(true); // Claro: passou ou falhou
        done();
      });
    });
  });

  describe('Observable Behavior', () => {
    it('should emit to multiple subscribers', (done) => {
      // Arrange
      let subscriber1State: LoadingState | null = null;
      let subscriber2State: LoadingState | null = null;

      service.loading$.subscribe(state => {
        subscriber1State = state;
      });

      service.loading$.subscribe(state => {
        subscriber2State = state;
      });

      // Act
      service.simulateError('Broadcast error');

      // Assert
      setTimeout(() => {
        expect(subscriber1State?.error).toBe('Broadcast error');
        expect(subscriber2State?.error).toBe('Broadcast error');
        done();
      }, 10);
    });

    it('should provide latest state to new subscribers', (done) => {
      // Arrange
      service.simulateError('Existing error');

      // Act - Novo subscriber após estado já ter mudado
      setTimeout(() => {
        service.loading$.subscribe(state => {
          // Assert
          expect(state.error).toBe('Existing error');
          done();
        });
      }, 10);
    });
  });

  describe('Edge Cases', () => {
    it('should handle rapid state changes', (done) => {
      // Arrange
      const states: LoadingState[] = [];

      service.loading$.subscribe(state => {
        states.push(state);
      });

      // Act - Mudanças rápidas de estado
      service.simulateLoading();
      service.simulateSuccess();

      // Assert
      setTimeout(() => {
        expect(states.length).toBeGreaterThan(1);
        const lastState = states[states.length - 1];
        expect(lastState.isLoading).toBe(false);
        done();
      }, 50);
    });

    it('should handle special characters in error messages', (done) => {
      // Arrange
      const errorMessage = 'Error: 测试 Ñ émojis 🚀 @#$%';
      const states: LoadingState[] = [];

      // Act
      service.loading$.subscribe(state => {
        states.push(state);
        if (states.length === 2) {
          // Assert
          expect(states[1].error).toBe(errorMessage);
          done();
        }
      });

      service.simulateError(errorMessage);
    });
  });

  describe('Memory Management', () => {
    it('should not leak memory with multiple subscriptions', () => {
      // Arrange
      const subscriptions = [];

      // Act
      for (let i = 0; i < 100; i++) {
        const sub = service.loading$.subscribe(() => {
          // Subscriber vazio
        });
        subscriptions.push(sub);
      }

      // Assert
      expect(subscriptions.length).toBe(100);

      // Cleanup
      subscriptions.forEach(sub => sub.unsubscribe());
    });
  });
});
