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

describe('AdminService - Negative Test Cases', () => {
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

  describe('validateAdmin - Negative Scenarios', () => {
    it('should throw UnauthorizedException for unregistered email', async () => {
      // Arrange
      const email = 'unregistered@example.com';
      const password = 'admin123';

      mockAdminRepository.findOne.mockResolvedValue(null);

      // Act & Assert
      await expect(service.validateAdmin(email, password)).rejects.toThrow(UnauthorizedException);
      await expect(service.validateAdmin(email, password)).rejects.toThrow('Email not registered');
      expect(adminRepository.findOne).toHaveBeenCalledWith({ where: { email } });
    });

    it('should throw UnauthorizedException for deactivated admin account', async () => {
      // Arrange
      const email = 'admin@bagim.az';
      const password = 'admin123';

      const mockAdmin: Admin = {
        id: 1,
        email,
        password: '$2b$10$hashedpassword',
        firstName: 'John',
        lastName: 'Doe',
        isActive: false, // Deactivated account
        isSuperAdmin: false,
        lastLoginAt: null,
        rememberToken: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);

      // Act & Assert
      await expect(service.validateAdmin(email, password)).rejects.toThrow(UnauthorizedException);
      await expect(service.validateAdmin(email, password)).rejects.toThrow('Admin account is deactivated');
    });

    it('should throw UnauthorizedException for incorrect password', async () => {
      // Arrange
      const email = 'admin@bagim.az';
      const password = 'wrongpassword';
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
      mockedBcrypt.compare.mockResolvedValue(false as never);

      // Act & Assert
      await expect(service.validateAdmin(email, password)).rejects.toThrow(UnauthorizedException);
      await expect(service.validateAdmin(email, password)).rejects.toThrow('Incorrect password');
      expect(bcrypt.compare).toHaveBeenCalledWith(password, hashedPassword);
    });
  });

  describe('login - Negative Scenarios', () => {
    it('should throw UnauthorizedException for unregistered email', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'unregistered@example.com',
        password: 'admin123',
        rememberMe: false,
      };

      mockAdminRepository.findOne.mockResolvedValue(null);

      // Act & Assert
      await expect(service.login(loginDto)).rejects.toThrow(UnauthorizedException);
      await expect(service.login(loginDto)).rejects.toThrow('Email not registered');
    });

    it('should throw UnauthorizedException for deactivated account', async () => {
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
        isActive: false, // Deactivated account
        isSuperAdmin: false,
        lastLoginAt: null,
        rememberToken: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);

      // Act & Assert
      await expect(service.login(loginDto)).rejects.toThrow(UnauthorizedException);
      await expect(service.login(loginDto)).rejects.toThrow('Admin account is deactivated');
    });

    it('should throw UnauthorizedException for incorrect password', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'admin@bagim.az',
        password: 'wrongpassword',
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

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);
      mockedBcrypt.compare.mockResolvedValue(false as never);

      // Act & Assert
      await expect(service.login(loginDto)).rejects.toThrow(UnauthorizedException);
      await expect(service.login(loginDto)).rejects.toThrow('Incorrect password');
    });

    it('should throw BadRequestException for invalid email format', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'invalid-email',
        password: 'admin123',
        rememberMe: false,
      };

      mockAdminRepository.findOne.mockRejectedValue(new Error('Invalid email format'));

      // Act & Assert
      await expect(service.login(loginDto)).rejects.toThrow(BadRequestException);
      await expect(service.login(loginDto)).rejects.toThrow('Invalid email address');
    });
  });

  describe('requestPasswordReset - Negative Scenarios', () => {
    it('should throw NotFoundException for unregistered email', async () => {
      // Arrange
      const resetDto: PasswordResetRequestDto = {
        email: 'unregistered@example.com',
      };

      mockAdminRepository.findOne.mockResolvedValue(null);

      // Act & Assert
      await expect(service.requestPasswordReset(resetDto)).rejects.toThrow(NotFoundException);
      await expect(service.requestPasswordReset(resetDto)).rejects.toThrow('Email not registered');
      expect(adminRepository.findOne).toHaveBeenCalledWith({ where: { email: resetDto.email } });
    });
  });

  describe('resetPassword - Negative Scenarios', () => {
    it('should throw BadRequestException for invalid reset token', async () => {
      // Arrange
      const resetDto: PasswordResetDto = {
        email: 'admin@bagim.az',
        token: 'invalid-token',
        newPassword: 'newpassword123',
      };

      mockAdminRepository.findOne.mockResolvedValue(null);

      // Act & Assert
      await expect(service.resetPassword(resetDto)).rejects.toThrow(BadRequestException);
      await expect(service.resetPassword(resetDto)).rejects.toThrow('Invalid or expired reset token');
      expect(adminRepository.findOne).toHaveBeenCalledWith({
        where: {
          email: resetDto.email,
          passwordResetToken: resetDto.token,
        },
      });
    });

    it('should throw BadRequestException for expired reset token', async () => {
      // Arrange
      const resetDto: PasswordResetDto = {
        email: 'admin@bagim.az',
        token: 'expired-token',
        newPassword: 'newpassword123',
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
        passwordResetToken: 'expired-token',
        passwordResetExpires: new Date(Date.now() - 24 * 60 * 60 * 1000), // Expired
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);

      // Act & Assert
      await expect(service.resetPassword(resetDto)).rejects.toThrow(BadRequestException);
      await expect(service.resetPassword(resetDto)).rejects.toThrow('Invalid or expired reset token');
    });

    it('should throw BadRequestException for admin without reset token', async () => {
      // Arrange
      const resetDto: PasswordResetDto = {
        email: 'admin@bagim.az',
        token: 'valid-token',
        newPassword: 'newpassword123',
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
        passwordResetToken: 'valid-token',
        passwordResetExpires: null, // No expiration date
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-01T00:00:00Z'),
      };

      mockAdminRepository.findOne.mockResolvedValue(mockAdmin);

      // Act & Assert
      await expect(service.resetPassword(resetDto)).rejects.toThrow(BadRequestException);
      await expect(service.resetPassword(resetDto)).rejects.toThrow('Invalid or expired reset token');
    });
  });
});
