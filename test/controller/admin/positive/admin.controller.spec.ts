import { Test, TestingModule } from '@nestjs/testing';
import { AdminController } from '../../../../src/modules/admin/admin.controller';
import { AdminService } from '../../../../src/modules/admin/admin.service';
import { AdminLoginDto } from '../../../../src/modules/admin/dto/admin-login.dto';
import { PasswordResetRequestDto, PasswordResetDto } from '../../../../src/modules/admin/dto/password-reset.dto';
import { LoginResponseDto, AdminResponseDto } from '../../../../src/modules/admin/dto/admin-response.dto';
import { UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';

describe('AdminController - Positive Test Cases', () => {
  let controller: AdminController;
  let service: AdminService;

  const mockAdminService = {
    login: jest.fn(),
    requestPasswordReset: jest.fn(),
    resetPassword: jest.fn(),
    findByEmail: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AdminController],
      providers: [
        {
          provide: AdminService,
          useValue: mockAdminService,
        },
      ],
    }).compile();

    controller = module.get<AdminController>(AdminController);
    service = module.get<AdminService>(AdminService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /admin/login - Positive Scenarios', () => {
    it('should successfully login with valid credentials', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'admin@bagim.az',
        password: 'admin123',
        rememberMe: false,
      };

      const mockAdminResponse: AdminResponseDto = {
        id: 1,
        email: 'admin@bagim.az',
        firstName: 'John',
        lastName: 'Doe',
        isActive: true,
        isSuperAdmin: false,
        lastLoginAt: new Date('2024-01-15T10:30:00Z'),
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-15T10:30:00Z'),
      };

      const mockLoginResponse: LoginResponseDto = {
        admin: mockAdminResponse,
        accessToken: 'mock-jwt-token',
        expiresIn: 86400, // 1 day
      };

      mockAdminService.login.mockResolvedValue(mockLoginResponse);

      // Act
      const result = await controller.login(loginDto);

      // Assert
      expect(result).toEqual(mockLoginResponse);
      expect(service.login).toHaveBeenCalledWith(loginDto);
      expect(result.admin.email).toBe('admin@bagim.az');
      expect(result.accessToken).toBeDefined();
      expect(result.expiresIn).toBe(86400);
    });

    it('should successfully login with remember me option', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'admin@bagim.az',
        password: 'admin123',
        rememberMe: true,
      };

      const mockAdminResponse: AdminResponseDto = {
        id: 1,
        email: 'admin@bagim.az',
        firstName: 'John',
        lastName: 'Doe',
        isActive: true,
        isSuperAdmin: false,
        lastLoginAt: new Date('2024-01-15T10:30:00Z'),
        createdAt: new Date('2024-01-01T00:00:00Z'),
        updatedAt: new Date('2024-01-15T10:30:00Z'),
      };

      const mockLoginResponse: LoginResponseDto = {
        admin: mockAdminResponse,
        accessToken: 'mock-jwt-token',
        expiresIn: 2592000, // 30 days
      };

      mockAdminService.login.mockResolvedValue(mockLoginResponse);

      // Act
      const result = await controller.login(loginDto);

      // Assert
      expect(result).toEqual(mockLoginResponse);
      expect(service.login).toHaveBeenCalledWith(loginDto);
      expect(result.expiresIn).toBe(2592000); // 30 days for remember me
    });
  });

  describe('POST /admin/password-reset/request - Positive Scenarios', () => {
    it('should successfully request password reset for valid email', async () => {
      // Arrange
      const resetDto: PasswordResetRequestDto = {
        email: 'admin@bagim.az',
      };

      const mockResponse = { message: 'Password reset email sent' };
      mockAdminService.requestPasswordReset.mockResolvedValue(mockResponse);

      // Act
      const result = await controller.requestPasswordReset(resetDto);

      // Assert
      expect(result).toEqual(mockResponse);
      expect(service.requestPasswordReset).toHaveBeenCalledWith(resetDto);
      expect(result.message).toBe('Password reset email sent');
    });
  });

  describe('POST /admin/password-reset/confirm - Positive Scenarios', () => {
    it('should successfully reset password with valid token', async () => {
      // Arrange
      const resetDto: PasswordResetDto = {
        email: 'admin@bagim.az',
        token: 'valid-reset-token',
        newPassword: 'newpassword123',
      };

      const mockResponse = { message: 'Password reset successfully' };
      mockAdminService.resetPassword.mockResolvedValue(mockResponse);

      // Act
      const result = await controller.resetPassword(resetDto);

      // Assert
      expect(result).toEqual(mockResponse);
      expect(service.resetPassword).toHaveBeenCalledWith(resetDto);
      expect(result.message).toBe('Password reset successfully');
    });
  });

  describe('GET /admin/dashboard - Positive Scenarios', () => {
    it('should successfully return dashboard data', async () => {
      // Arrange
      const expectedDashboardData = {
        message: 'Admin dashboard data',
        data: {
          totalUsers: 0,
          totalProperties: 0,
          totalRevenue: 0,
          recentActivity: [],
        },
      };

      // Act
      const result = await controller.getDashboard();

      // Assert
      expect(result).toEqual(expectedDashboardData);
      expect(result.message).toBe('Admin dashboard data');
      expect(result.data).toBeDefined();
      expect(result.data.totalUsers).toBe(0);
      expect(result.data.totalProperties).toBe(0);
      expect(result.data.totalRevenue).toBe(0);
      expect(result.data.recentActivity).toEqual([]);
    });
  });
});
