/**
 * Base Model
 * 
 * Modelo base para todas as entidades de domínio
 * Garante imutabilidade e validações básicas
 */

export interface BaseEntity {
  readonly id: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export abstract class BaseModel implements BaseEntity {
  readonly id: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  protected constructor(props: BaseEntity) {
    this.id = props.id;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
    Object.freeze(this);
  }

  /**
   * Verifica se a entidade é válida
   */
  abstract isValid(): boolean;

  /**
   * Retorna uma cópia imutável da entidade
   */
  toJSON(): Readonly<Record<string, unknown>> {
    return Object.freeze({ ...this });
  }
}
