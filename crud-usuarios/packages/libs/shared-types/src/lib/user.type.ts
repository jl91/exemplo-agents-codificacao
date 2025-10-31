/**
 * Tipo base para representação de usuário no sistema
 */
export interface User {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

/**
 * DTO para criação de usuário
 */
export interface CreateUserDto {
  readonly name: string;
  readonly email: string;
}

/**
 * DTO para atualização de usuário
 */
export interface UpdateUserDto {
  readonly name?: string;
  readonly email?: string;
}

/**
 * Response padrão para operações de usuário
 */
export interface UserResponse {
  readonly success: boolean;
  readonly data?: User;
  readonly message?: string;
}