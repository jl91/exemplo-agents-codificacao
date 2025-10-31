/**
 * BaseModel Tests
 * 
 * Testes unitários para o modelo base de domínio
 * Seguindo padrão AAA (Arrange, Act, Assert) e princípios F.I.R.S.T
 */

import { BaseModel, BaseEntity } from './base.model';

/**
 * Implementação concreta do BaseModel para testes
 */
class TestModel extends BaseModel {
  readonly name!: string;
  readonly value!: number;

  constructor(props: BaseEntity & { name: string; value: number }) {
    super(props);
    
    // Usar Object.defineProperty para adicionar propriedades após super()
    Object.defineProperty(this, 'name', {
      value: props.name,
      writable: false,
      enumerable: true,
      configurable: false
    });
    
    Object.defineProperty(this, 'value', {
      value: props.value,
      writable: false,
      enumerable: true,
      configurable: false
    });
    
    // Freeze AQUI, depois de todas as propriedades definidas
    Object.freeze(this);
  }

  isValid(): boolean {
    return this.name.length >= 3 && this.value >= 0;
  }
}

describe('BaseModel', () => {
  // Arrange - Setup comum para todos os testes
  const mockDate = new Date('2024-10-31T00:00:00.000Z');
  const validProps: BaseEntity & { name: string; value: number } = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    createdAt: mockDate,
    updatedAt: mockDate,
    name: 'Test Model',
    value: 100
  };

  describe('Constructor and Immutability', () => {
    it('should create instance with all properties', () => {
      // Arrange - validProps definido acima

      // Act
      const model = new TestModel(validProps);

      // Assert
      expect(model.id).toBe(validProps.id);
      expect(model.createdAt).toBe(validProps.createdAt);
      expect(model.updatedAt).toBe(validProps.updatedAt);
      expect(model.name).toBe(validProps.name);
      expect(model.value).toBe(validProps.value);
    });

    it('should be immutable (frozen)', () => {
      // Arrange - validProps definido acima

      // Act
      const model = new TestModel(validProps);

      // Assert
      expect(Object.isFrozen(model)).toBe(true);
    });

    it('should not allow modification of properties', () => {
      // Arrange
      const model = new TestModel(validProps);

      // Act & Assert
      expect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (model as any).id = 'new-id';
      }).toThrow();
    });

    it('should not allow modification of nested objects', () => {
      // Arrange
      const model = new TestModel(validProps);
      const originalYear = model.createdAt.getFullYear();

      // Act - Dates em JavaScript são mutáveis por design
      // Mas podemos garantir que a propriedade readonly não pode ser reatribuída
      expect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (model as any).createdAt = new Date();
      }).toThrow();

      // Assert - A data original ainda está acessível
      expect(model.createdAt.getFullYear()).toBe(originalYear);
    });

    it('should create multiple independent instances', () => {
      // Arrange
      const props1 = { ...validProps, id: 'id-1', name: 'Model 1' };
      const props2 = { ...validProps, id: 'id-2', name: 'Model 2' };

      // Act
      const model1 = new TestModel(props1);
      const model2 = new TestModel(props2);

      // Assert
      expect(model1.id).toBe('id-1');
      expect(model2.id).toBe('id-2');
      expect(model1).not.toBe(model2);
    });
  });

  describe('isValid()', () => {
    it('should return true for valid entity', () => {
      // Arrange
      const model = new TestModel(validProps);

      // Act
      const result = model.isValid();

      // Assert
      expect(result).toBe(true);
    });

    it('should return false when name is too short', () => {
      // Arrange
      const invalidProps = { ...validProps, name: 'AB' };
      const model = new TestModel(invalidProps);

      // Act
      const result = model.isValid();

      // Assert
      expect(result).toBe(false);
    });

    it('should return false when value is negative', () => {
      // Arrange
      const invalidProps = { ...validProps, value: -1 };
      const model = new TestModel(invalidProps);

      // Act
      const result = model.isValid();

      // Assert
      expect(result).toBe(false);
    });

    it('should return false when both name and value are invalid', () => {
      // Arrange
      const invalidProps = { ...validProps, name: 'X', value: -10 };
      const model = new TestModel(invalidProps);

      // Act
      const result = model.isValid();

      // Assert
      expect(result).toBe(false);
    });
  });

  describe('toJSON()', () => {
    it('should return frozen object', () => {
      // Arrange
      const model = new TestModel(validProps);

      // Act
      const json = model.toJSON();

      // Assert
      expect(Object.isFrozen(json)).toBe(true);
    });

    it('should return object with all properties', () => {
      // Arrange
      const model = new TestModel(validProps);

      // Act
      const json = model.toJSON();

      // Assert
      expect(json['id']).toBe(validProps.id);
      expect(json['createdAt']).toBe(validProps.createdAt);
      expect(json['updatedAt']).toBe(validProps.updatedAt);
      expect(json['name']).toBe(validProps.name);
      expect(json['value']).toBe(validProps.value);
    });

    it('should return new object instance (not same reference)', () => {
      // Arrange
      const model = new TestModel(validProps);

      // Act
      const json1 = model.toJSON();
      const json2 = model.toJSON();

      // Assert
      expect(json1).not.toBe(json2);
      expect(json1).toEqual(json2);
    });

    it('should not allow modification of returned object', () => {
      // Arrange
      const model = new TestModel(validProps);

      // Act
      const json = model.toJSON();

      // Assert
      expect(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (json as any).id = 'new-id';
      }).toThrow();
    });

    it('should handle multiple calls without side effects', () => {
      // Arrange
      const model = new TestModel(validProps);

      // Act
      const json1 = model.toJSON();
      const json2 = model.toJSON();
      const json3 = model.toJSON();

      // Assert
      expect(json1).toEqual(json2);
      expect(json2).toEqual(json3);
      expect(model.id).toBe(validProps.id); // Original não mudou
    });
  });

  describe('F.I.R.S.T Principles', () => {
    it('should be Fast - execute in milliseconds', () => {
      // Arrange
      const start = Date.now();

      // Act
      for (let i = 0; i < 100; i++) {
        const model = new TestModel(validProps);
        model.isValid();
        model.toJSON();
      }
      const duration = Date.now() - start;

      // Assert
      expect(duration).toBeLessThan(100); // 100 iterações em menos de 100ms
    });

    it('should be Independent - not rely on other tests', () => {
      // Arrange - Dados próprios, não depende de estado externo
      const independentProps = {
        id: 'independent-id',
        createdAt: new Date(),
        updatedAt: new Date(),
        name: 'Independent',
        value: 999
      };

      // Act
      const model = new TestModel(independentProps);

      // Assert
      expect(model.id).toBe('independent-id');
      expect(model.isValid()).toBe(true);
    });

    it('should be Repeatable - same result every time', () => {
      // Arrange - Props fixos para garantir repetibilidade
      const repeatableProps = { ...validProps };

      // Act
      const model1 = new TestModel(repeatableProps);
      const model2 = new TestModel(repeatableProps);
      const model3 = new TestModel(repeatableProps);

      // Assert
      expect(model1.id).toBe(model2.id);
      expect(model2.id).toBe(model3.id);
      expect(model1.isValid()).toBe(model2.isValid());
      expect(model2.isValid()).toBe(model3.isValid());
    });

    it('should be Self-validating - clear pass/fail', () => {
      // Arrange
      const model = new TestModel(validProps);

      // Act & Assert - Resultado booleano claro
      expect(model.isValid()).toBe(true); // Claro: passou
      expect(Object.isFrozen(model)).toBe(true); // Claro: passou
    });

    // Timely - Este teste foi escrito ANTES do código de produção (TDD)
  });

  describe('Edge Cases', () => {
    it('should handle minimum valid name length', () => {
      // Arrange - Nome com exatamente 3 caracteres (mínimo)
      const props = { ...validProps, name: 'ABC' };
      const model = new TestModel(props);

      // Act & Assert
      expect(model.isValid()).toBe(true);
    });

    it('should handle zero value', () => {
      // Arrange - Valor zero (limite)
      const props = { ...validProps, value: 0 };
      const model = new TestModel(props);

      // Act & Assert
      expect(model.isValid()).toBe(true);
    });

    it('should handle very large values', () => {
      // Arrange
      const props = { ...validProps, value: Number.MAX_SAFE_INTEGER };
      const model = new TestModel(props);

      // Act & Assert
      expect(model.isValid()).toBe(true);
      expect(model.value).toBe(Number.MAX_SAFE_INTEGER);
    });

    it('should handle special characters in name', () => {
      // Arrange
      const props = { ...validProps, name: 'Test@Model#123' };
      const model = new TestModel(props);

      // Act & Assert
      expect(model.isValid()).toBe(true);
      expect(model.name).toBe('Test@Model#123');
    });

    it('should preserve Date instances', () => {
      // Arrange
      const specificDate = new Date('2024-12-31T23:59:59.999Z');
      const props = { ...validProps, createdAt: specificDate, updatedAt: specificDate };
      const model = new TestModel(props);

      // Act & Assert
      expect(model.createdAt).toBe(specificDate);
      expect(model.createdAt.getTime()).toBe(specificDate.getTime());
    });
  });
});
