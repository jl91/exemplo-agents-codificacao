/**
 * Domain Errors Tests
 * 
 * Testes unitários para erros de domínio
 * Seguindo padrão AAA (Arrange, Act, Assert) e princípios F.I.R.S.T
 */

import { DomainError, ValidationError, NotFoundError } from './index';

describe('Domain Errors', () => {
  describe('DomainError', () => {
    it('should create error with message', () => {
      // Arrange
      const message = 'Domain error occurred';

      // Act
      const error = new DomainError(message);

      // Assert
      expect(error.message).toBe(message);
      expect(error.name).toBe('DomainError');
    });

    it('should be instance of Error', () => {
      // Arrange & Act
      const error = new DomainError('test error');

      // Assert
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(DomainError);
    });

    it('should be immutable (frozen)', () => {
      // Arrange & Act
      const error = new DomainError('test error');

      // Assert
      expect(Object.isFrozen(error)).toBe(true);
    });

    it('should not allow modification of message', () => {
      // Arrange
      const error = new DomainError('original message');

      // Act & Assert
      expect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (error as any).message = 'new message';
      }).toThrow();
    });

    it('should not allow modification of name', () => {
      // Arrange
      const error = new DomainError('test');

      // Act & Assert
      expect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (error as any).name = 'NewError';
      }).toThrow();
    });

    it('should preserve stack trace', () => {
      // Arrange & Act
      const error = new DomainError('test');

      // Assert
      expect(error.stack).toBeDefined();
      expect(error.stack).toContain('DomainError');
    });

    it('should handle empty message', () => {
      // Arrange & Act
      const error = new DomainError('');

      // Assert
      expect(error.message).toBe('');
      expect(error.name).toBe('DomainError');
    });

    it('should handle very long messages', () => {
      // Arrange
      const longMessage = 'A'.repeat(1000);

      // Act
      const error = new DomainError(longMessage);

      // Assert
      expect(error.message).toBe(longMessage);
      expect(error.message.length).toBe(1000);
    });

    it('should handle special characters in message', () => {
      // Arrange
      const message = 'Error: 测试 Ñ émojis 🚀 symbols @#$%';

      // Act
      const error = new DomainError(message);

      // Assert
      expect(error.message).toBe(message);
    });
  });

  describe('ValidationError', () => {
    it('should create error with message and field', () => {
      // Arrange
      const message = 'Invalid email format';
      const field = 'email';

      // Act
      const error = new ValidationError(message, field);

      // Assert
      expect(error.message).toBe(message);
      expect(error.field).toBe(field);
      expect(error.name).toBe('ValidationError');
    });

    it('should be instance of DomainError', () => {
      // Arrange & Act
      const error = new ValidationError('validation failed', 'username');

      // Assert
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(DomainError);
      expect(error).toBeInstanceOf(ValidationError);
    });

    it('should be immutable (frozen)', () => {
      // Arrange & Act
      const error = new ValidationError('test', 'field');

      // Assert
      expect(Object.isFrozen(error)).toBe(true);
    });

    it('should not allow modification of field', () => {
      // Arrange
      const error = new ValidationError('test', 'email');

      // Act & Assert
      expect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (error as any).field = 'username';
      }).toThrow();
    });

    it('should handle undefined field', () => {
      // Arrange & Act
      const error = new ValidationError('general validation error');

      // Assert
      expect(error.field).toBeUndefined();
      expect(error.message).toBe('general validation error');
    });

    it('should handle empty field name', () => {
      // Arrange & Act
      const error = new ValidationError('error', '');

      // Assert
      expect(error.field).toBe('');
    });

    it('should preserve field as readonly', () => {
      // Arrange
      const error = new ValidationError('test', 'email');

      // Act & Assert
      expect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (error as any).field = 'newField';
      }).toThrow();
    });

    it('should handle multiple validation errors with different fields', () => {
      // Arrange & Act
      const error1 = new ValidationError('Invalid email', 'email');
      const error2 = new ValidationError('Too short', 'password');
      const error3 = new ValidationError('Required', 'name');

      // Assert
      expect(error1.field).toBe('email');
      expect(error2.field).toBe('password');
      expect(error3.field).toBe('name');
      expect(error1).not.toBe(error2);
      expect(error2).not.toBe(error3);
    });

    it('should handle nested field paths', () => {
      // Arrange
      const field = 'user.address.zipCode';

      // Act
      const error = new ValidationError('Invalid zip code', field);

      // Assert
      expect(error.field).toBe(field);
    });

    it('should preserve stack trace', () => {
      // Arrange & Act
      const error = new ValidationError('test', 'field');

      // Assert
      expect(error.stack).toBeDefined();
      expect(error.stack).toContain('ValidationError');
    });
  });

  describe('NotFoundError', () => {
    it('should create error with message', () => {
      // Arrange
      const message = 'User not found';

      // Act
      const error = new NotFoundError(message);

      // Assert
      expect(error.message).toBe(message);
      expect(error.name).toBe('NotFoundError');
    });

    it('should be instance of DomainError', () => {
      // Arrange & Act
      const error = new NotFoundError('resource not found');

      // Assert
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(DomainError);
      expect(error).toBeInstanceOf(NotFoundError);
    });

    it('should be immutable (frozen)', () => {
      // Arrange & Act
      const error = new NotFoundError('not found');

      // Assert
      expect(Object.isFrozen(error)).toBe(true);
    });

    it('should not allow modification of message', () => {
      // Arrange
      const error = new NotFoundError('original not found');

      // Act & Assert
      expect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (error as any).message = 'new message';
      }).toThrow();
    });

    it('should not allow modification of name', () => {
      // Arrange
      const error = new NotFoundError('test');

      // Act & Assert
      expect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (error as any).name = 'NewError';
      }).toThrow();
    });

    it('should preserve stack trace', () => {
      // Arrange & Act
      const error = new NotFoundError('not found');

      // Assert
      expect(error.stack).toBeDefined();
      expect(error.stack).toContain('NotFoundError');
    });

    it('should handle different resource types in message', () => {
      // Arrange & Act
      const userError = new NotFoundError('User with id 123 not found');
      const productError = new NotFoundError('Product with SKU ABC not found');

      // Assert
      expect(userError.message).toContain('User');
      expect(productError.message).toContain('Product');
      expect(userError).not.toBe(productError);
    });

    it('should handle empty message', () => {
      // Arrange & Act
      const error = new NotFoundError('');

      // Assert
      expect(error.message).toBe('');
      expect(error.name).toBe('NotFoundError');
    });
  });

  describe('Error Hierarchy and Polymorphism', () => {
    it('should allow catching all domain errors', () => {
      // Arrange
      const errors: DomainError[] = [
        new DomainError('domain'),
        new ValidationError('validation', 'field'),
        new NotFoundError('not found')
      ];

      // Act & Assert
      errors.forEach(error => {
        expect(error).toBeInstanceOf(DomainError);
        expect(error).toBeInstanceOf(Error);
      });
    });

    it('should distinguish between different error types', () => {
      // Arrange
      const domainError = new DomainError('domain');
      const validationError = new ValidationError('validation', 'field');
      const notFoundError = new NotFoundError('not found');

      // Act & Assert
      expect(domainError).toBeInstanceOf(DomainError);
      expect(domainError).not.toBeInstanceOf(ValidationError);
      expect(domainError).not.toBeInstanceOf(NotFoundError);

      expect(validationError).toBeInstanceOf(DomainError);
      expect(validationError).toBeInstanceOf(ValidationError);
      expect(validationError).not.toBeInstanceOf(NotFoundError);

      expect(notFoundError).toBeInstanceOf(DomainError);
      expect(notFoundError).not.toBeInstanceOf(ValidationError);
      expect(notFoundError).toBeInstanceOf(NotFoundError);
    });

    it('should handle try-catch with specific error types', () => {
      // Arrange
      const throwValidationError = (): void => {
        throw new ValidationError('invalid input', 'email');
      };

      const throwNotFoundError = (): void => {
        throw new NotFoundError('resource missing');
      };

      // Act & Assert
      expect(throwValidationError).toThrow(ValidationError);
      expect(throwValidationError).toThrow(DomainError);
      expect(throwValidationError).toThrow(Error);

      expect(throwNotFoundError).toThrow(NotFoundError);
      expect(throwNotFoundError).toThrow(DomainError);
      expect(throwNotFoundError).toThrow(Error);
    });
  });

  describe('F.I.R.S.T Principles', () => {
    it('should be Fast - create errors in milliseconds', () => {
      // Arrange
      const start = Date.now();

      // Act
      for (let i = 0; i < 1000; i++) {
        new DomainError('test');
        new ValidationError('test', 'field');
        new NotFoundError('test');
      }
      const duration = Date.now() - start;

      // Assert
      expect(duration).toBeLessThan(100); // 3000 erros em menos de 100ms
    });

    it('should be Independent - not rely on external state', () => {
      // Arrange & Act
      const error = new ValidationError('independent test', 'independentField');

      // Assert
      expect(error.field).toBe('independentField');
      expect(error.message).toBe('independent test');
    });

    it('should be Repeatable - same inputs produce same outputs', () => {
      // Arrange
      const message = 'repeatable message';
      const field = 'repeatableField';

      // Act
      const error1 = new ValidationError(message, field);
      const error2 = new ValidationError(message, field);
      const error3 = new ValidationError(message, field);

      // Assert
      expect(error1.message).toBe(error2.message);
      expect(error2.message).toBe(error3.message);
      expect(error1.field).toBe(error2.field);
      expect(error2.field).toBe(error3.field);
    });

    it('should be Self-validating - clear pass/fail assertions', () => {
      // Arrange & Act
      const error = new NotFoundError('self validating test');

      // Assert
      expect(Object.isFrozen(error)).toBe(true); // Claro: passou
      expect(error).toBeInstanceOf(NotFoundError); // Claro: passou
    });
  });
});
