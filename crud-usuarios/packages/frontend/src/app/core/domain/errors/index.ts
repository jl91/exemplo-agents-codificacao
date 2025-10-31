/**
 * Domain Errors
 * 
 * Erros específicos do domínio da aplicação
 */

export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainError';
    Object.freeze(this);
  }
}

export class ValidationError extends DomainError {
  readonly field?: string;
  
  constructor(message: string, field?: string) {
    super(message);
    this.name = 'ValidationError';
    
    Object.defineProperty(this, 'field', {
      value: field,
      writable: false,
      enumerable: true,
      configurable: false
    });
    
    // Não chamar Object.freeze novamente pois super() já faz isso
  }
}

export class NotFoundError extends DomainError {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
    Object.freeze(this);
  }
}
