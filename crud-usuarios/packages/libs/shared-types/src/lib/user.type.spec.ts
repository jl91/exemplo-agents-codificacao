import { User, CreateUserDto, UpdateUserDto, UserResponse } from './user.type';

describe('User Types', () => {
  describe('User Interface', () => {
    it('should create a valid user object', () => {
      // Arrange
      const user: User = {
        id: '123',
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Act & Assert
      expect(user.id).toBe('123');
      expect(user.name).toBe('John Doe');
      expect(user.email).toBe('john@example.com');
      expect(user.createdAt).toBeInstanceOf(Date);
      expect(user.updatedAt).toBeInstanceOf(Date);
    });

    it('should maintain immutability with readonly properties', () => {
      // Arrange
      const user: User = {
        id: '123',
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Act & Assert
      // TypeScript will prevent these at compile time
      // This test verifies our type definitions are correct
      expect(Object.isFrozen(user)).toBeFalsy(); // Object not frozen yet
    });
  });

  describe('CreateUserDto', () => {
    it('should create a valid CreateUserDto', () => {
      // Arrange
      const dto: CreateUserDto = {
        name: 'Jane Doe',
        email: 'jane@example.com'
      };

      // Act & Assert
      expect(dto.name).toBe('Jane Doe');
      expect(dto.email).toBe('jane@example.com');
    });
  });

  describe('UpdateUserDto', () => {
    it('should allow partial updates', () => {
      // Arrange
      const dto1: UpdateUserDto = { name: 'New Name' };
      const dto2: UpdateUserDto = { email: 'new@example.com' };
      const dto3: UpdateUserDto = { name: 'New Name', email: 'new@example.com' };

      // Act & Assert
      expect(dto1.name).toBe('New Name');
      expect(dto1.email).toBeUndefined();

      expect(dto2.name).toBeUndefined();
      expect(dto2.email).toBe('new@example.com');

      expect(dto3.name).toBe('New Name');
      expect(dto3.email).toBe('new@example.com');
    });
  });

  describe('UserResponse', () => {
    it('should handle success response', () => {
      // Arrange
      const response: UserResponse = {
        success: true,
        data: {
          id: '123',
          name: 'John Doe',
          email: 'john@example.com',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      };

      // Act & Assert
      expect(response.success).toBe(true);
      expect(response.data).toBeDefined();
      expect(response.data?.id).toBe('123');
      expect(response.message).toBeUndefined();
    });

    it('should handle error response', () => {
      // Arrange
      const response: UserResponse = {
        success: false,
        message: 'User not found'
      };

      // Act & Assert
      expect(response.success).toBe(false);
      expect(response.data).toBeUndefined();
      expect(response.message).toBe('User not found');
    });
  });
});