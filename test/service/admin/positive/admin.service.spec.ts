import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminService } from '../../../../src/modules/admin/admin.service';
import { Admin } from '../../../../src/modules/admin/entities/admin.entity';
import { AdminLoginDto } from '../../../../src/modules/admin/dto/admin-login.dto';
import { PasswordResetRequestDto, PasswordResetDto } from '../../../../src/modules/admin/dto/password-reset.dto';
import { UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

// Mock bcrypt
jest.mock('bcrypt');
const mockedBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('AdminService - Positive Test Cases', () => {
  let service: AdminService;
  let adminRepository: Repository<Admin>;

  const mockAdminRepository = {
    findOne: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AdminService,
        {
          provide: getRepositoryToken(Admin),
          useValue: mockAdminRepository,
        },
      ],
    }).compile();

    service = module.get<AdminService>(AdminService);
    adminRepository = module.get<Repository<Admin>>(getRepositoryToken(Admin));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('validateAdmin - Positive Scenarios', () => {
    it('should successfully validate admin with correct credentials', async () => {
      // Arrange
      const email = 'admin@bagim.az';
      const password = 'admin123';
      const hashedPassword = '$2b$10$hashedpassword';

      const mockAdmin: Admin = {
        id: 1,
        email,
        password: hashedPassword,
        firstName: 'John',
        lastName: 'Doe',
        isActive: true,
        isSuperAdmin: false,
        lastLoginAt: null,
        rememberToken: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);
      mockedBcrypt.compare.mockResolvedValue(true as never);

      // Act
      const result = await service.validateAdmin(email, password);

      // Assert
      expect(result).toEqual(mockAdmin);
      expect(adminRepository.findOne).toHaveBeenCalledWith({ where: { email } });
      expect(bcrypt.compare).toHaveBeenCalledWith(password, hashedPassword);
    });
  });

  describe('login - Positive Scenarios', () => {
    it('should successfully login admin with valid credentials', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'admin@bagim.az',
        password: 'admin123',
        rememberMe: false,
      };

      const mockAdmin: Admin = {
        id: 1,
        email: 'admin@bagim.az',
        password: '$2b$10$hashedpassword',
        firstName: 'John',
        lastName: 'Doe',
        isActive: true,
        isSuperAdmin: false,
        lastLoginAt: null,
        rememberToken: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      const updatedAdmin = { ...mockAdmin, lastLoginAt: new Date() };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);
      mockedBcrypt.compare.mockResolvedValue(true as never);
      mockAdminRepository.save.mockResolvedValue(updatedAdmin);

      // Act
      const result = await service.login(loginDto);

      // Assert
      expect(result).toHaveProperty('admin');
      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('expiresIn');
      expect(result.admin.email).toBe('admin@bagim.az');
      expect(result.admin.firstName).toBe('John');
      expect(result.admin.lastName).toBe('Doe');
      expect(result.admin.isActive).toBe(true);
      expect(result.expiresIn).toBe(86400); // 1 day
      expect(adminRepository.save).toHaveBeenCalled();
    });

    it('should successfully login admin with remember me option', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'admin@bagim.az',
        password: 'admin123',
        rememberMe: true,
      };

      const mockAdmin: Admin = {
        id: 1,
        email: 'admin@bagim.az',
        password: '$2b$10$hashedpassword',
        firstName: 'John',
        lastName: 'Doe',
        isActive: true,
        isSuperAdmin: false,
        lastLoginAt: null,
        rememberToken: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      const updatedAdmin = { ...mockAdmin, lastLoginAt: new Date(), rememberToken: 'remember-token' };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);
      mockedBcrypt.compare.mockResolvedValue(true as never);
      mockAdminRepository.save.mockResolvedValue(updatedAdmin);

      // Act
      const result = await service.login(loginDto);

      // Assert
      expect(result.expiresIn).toBe(2592000); // 30 days
      expect(adminRepository.save).toHaveBeenCalled();
    });
  });

  describe('requestPasswordReset - Positive Scenarios', () => {
    it('should successfully request password reset for valid email', async () => {
      // Arrange
      const resetDto: PasswordResetRequestDto = {
        email: 'admin@bagim.az',
      };

      const mockAdmin: Admin = {
        id: 1,
        email: 'admin@bagim.az',
        password: '$2b$10$hashedpassword',
        firstName: 'John',
        lastName: 'Doe',
        isActive: true,
        isSuperAdmin: false,
        lastLoginAt: null,
        rememberToken: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      const updatedAdmin = {
        ...mockAdmin,
        passwordResetToken: 'reset-token',
        passwordResetExpires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);
      mockAdminRepository.save.mockResolvedValue(updatedAdmin);

      // Act
      const result = await service.requestPasswordReset(resetDto);

      // Assert
      expect(result).toEqual({ message: 'Password reset email sent' });
      expect(adminRepository.findOne).toHaveBeenCalledWith({ where: { email: resetDto.email } });
      expect(adminRepository.save).toHaveBeenCalled();
    });
  });

  describe('resetPassword - Positive Scenarios', () => {
    it('should successfully reset password with valid token', async () => {
      // Arrange
      const resetDto: PasswordResetDto = {
        email: 'admin@bagim.az',
        token: 'valid-reset-token',
        newPassword: 'newpassword123',
      };

      const mockAdmin: Admin = {
        id: 1,
        email: 'admin@bagim.az',
        password: '$2b$10$oldhashedpassword',
        firstName: 'John',
        lastName: 'Doe',
        isActive: true,
        isSuperAdmin: false,
        lastLoginAt: null,
        rememberToken: null,
        passwordResetToken: 'valid-reset-token',
        passwordResetExpires: new Date(Date.now() + 24 * 60 * 60 * 1000),
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      const updatedAdmin = {
        ...mockAdmin,
        password: '$2b$10$newhashedpassword',
        passwordResetToken: null,
        passwordResetExpires: null,
      };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);
      mockedBcrypt.hash.mockResolvedValue('$2b$10$newhashedpassword' as never);
      mockAdminRepository.save.mockResolvedValue(updatedAdmin);

      // Act
      const result = await service.resetPassword(resetDto);

      // Assert
      expect(result).toEqual({ message: 'Password reset successfully' });
      expect(adminRepository.findOne).toHaveBeenCalledWith({
        where: {
          email: resetDto.email,
          passwordResetToken: resetDto.token,
        },
      });
      expect(bcrypt.hash).toHaveBeenCalledWith(resetDto.newPassword, 10);
      expect(adminRepository.save).toHaveBeenCalled();
    });
  });

  describe('findByEmail - Positive Scenarios', () => {
    it('should successfully find admin by email', async () => {
      // Arrange
      const email = 'admin@bagim.az';
      const mockAdmin: Admin = {
        id: 1,
        email,
        password: '$2b$10$hashedpassword',
        firstName: 'John',
        lastName: 'Doe',
        isActive: true,
        isSuperAdmin: false,
        lastLoginAt: null,
        rememberToken: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);

      // Act
      const result = await service.findByEmail(email);

      // Assert
      expect(result).toEqual(mockAdmin);
      expect(adminRepository.findOne).toHaveBeenCalledWith({ where: { email } });
    });
  });
});
