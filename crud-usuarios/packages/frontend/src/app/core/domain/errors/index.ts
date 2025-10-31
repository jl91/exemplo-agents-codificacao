/**
 * Domain Errors
 * 
 * Erros específicos do domínio da aplicação
 */

export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainError';
    // Freeze apenas se for DomainError direto (verificar pelo constructor.name)
    if (this.constructor === DomainError) {
      Object.freeze(this);
    }
  }
}

export class ValidationError extends DomainError {
  readonly field?: string;
  
  constructor(message: string, field?: string) {
    super(message);
    
    // Usar Object.defineProperty para name
    Object.defineProperty(this, 'name', {
      value: 'ValidationError',
      writable: false,
      enumerable: true,
      configurable: false
    });
    
    // Usar Object.defineProperty para field
    if (field !== undefined) {
      Object.defineProperty(this, 'field', {
        value: field,
        writable: false,
        enumerable: true,
        configurable: false
      });
    }
    
    // Freeze AQUI, depois de todas as propriedades definidas
    Object.freeze(this);
  }
}

export class NotFoundError extends DomainError {
  constructor(message: string) {
    super(message);
    
    // Usar Object.defineProperty para name
    Object.defineProperty(this, 'name', {
      value: 'NotFoundError',
      writable: false,
      enumerable: true,
      configurable: false
    });
    
    // Freeze AQUI, depois de todas as propriedades definidas
    Object.freeze(this);
  }
}
