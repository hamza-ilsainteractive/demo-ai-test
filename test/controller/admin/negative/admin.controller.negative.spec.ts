import { Test, TestingModule } from '@nestjs/testing';
import { AdminController } from '../../../../src/modules/admin/admin.controller';
import { AdminService } from '../../../../src/modules/admin/admin.service';
import { AdminLoginDto } from '../../../../src/modules/admin/dto/admin-login.dto';
import { PasswordResetRequestDto, PasswordResetDto } from '../../../../src/modules/admin/dto/password-reset.dto';
import { UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';

describe('AdminController - Negative Test Cases', () => {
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

  describe('POST /admin/login - Negative Scenarios', () => {
    it('should throw UnauthorizedException for invalid email format', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'invalid-email',
        password: 'admin123',
        rememberMe: false,
      };

      mockAdminService.login.mockRejectedValue(new BadRequestException('Invalid email address'));

      // Act & Assert
      await expect(controller.login(loginDto)).rejects.toThrow(BadRequestException);
      await expect(controller.login(loginDto)).rejects.toThrow('Invalid email address');
      expect(service.login).toHaveBeenCalledWith(loginDto);
    });

    it('should throw UnauthorizedException for unregistered email', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'unregistered@example.com',
        password: 'admin123',
        rememberMe: false,
      };

      mockAdminService.login.mockRejectedValue(new UnauthorizedException('Email not registered'));

      // Act & Assert
      await expect(controller.login(loginDto)).rejects.toThrow(UnauthorizedException);
      await expect(controller.login(loginDto)).rejects.toThrow('Email not registered');
      expect(service.login).toHaveBeenCalledWith(loginDto);
    });

    it('should throw UnauthorizedException for incorrect password', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'admin@bagim.az',
        password: 'wrongpassword',
        rememberMe: false,
      };

      mockAdminService.login.mockRejectedValue(new UnauthorizedException('Incorrect password'));

      // Act & Assert
      await expect(controller.login(loginDto)).rejects.toThrow(UnauthorizedException);
      await expect(controller.login(loginDto)).rejects.toThrow('Incorrect password');
      expect(service.login).toHaveBeenCalledWith(loginDto);
    });

    it('should throw UnauthorizedException for deactivated admin account', async () => {
      // Arrange
      const loginDto: AdminLoginDto = {
        email: 'deactivated@bagim.az',
        password: 'admin123',
        rememberMe: false,
      };

      mockAdminService.login.mockRejectedValue(new UnauthorizedException('Admin account is deactivated'));

      // Act & Assert
      await expect(controller.login(loginDto)).rejects.toThrow(UnauthorizedException);
      await expect(controller.login(loginDto)).rejects.toThrow('Admin account is deactivated');
      expect(service.login).toHaveBeenCalledWith(loginDto);
    });
  });

  describe('POST /admin/password-reset/request - Negative Scenarios', () => {
    it('should throw NotFoundException for unregistered email', async () => {
      // Arrange
      const resetDto: PasswordResetRequestDto = {
        email: 'unregistered@example.com',
      };

      mockAdminService.requestPasswordReset.mockRejectedValue(new NotFoundException('Email not registered'));

      // Act & Assert
      await expect(controller.requestPasswordReset(resetDto)).rejects.toThrow(NotFoundException);
      await expect(controller.requestPasswordReset(resetDto)).rejects.toThrow('Email not registered');
      expect(service.requestPasswordReset).toHaveBeenCalledWith(resetDto);
    });

    it('should throw BadRequestException for invalid email format', async () => {
      // Arrange
      const resetDto: PasswordResetRequestDto = {
        email: 'invalid-email',
      };

      mockAdminService.requestPasswordReset.mockRejectedValue(new BadRequestException('Invalid email address'));

      // Act & Assert
      await expect(controller.requestPasswordReset(resetDto)).rejects.toThrow(BadRequestException);
      await expect(controller.requestPasswordReset(resetDto)).rejects.toThrow('Invalid email address');
      expect(service.requestPasswordReset).toHaveBeenCalledWith(resetDto);
    });
  });

  describe('POST /admin/password-reset/confirm - Negative Scenarios', () => {
    it('should throw BadRequestException for invalid reset token', async () => {
      // Arrange
      const resetDto: PasswordResetDto = {
        email: 'admin@bagim.az',
        token: 'invalid-token',
        newPassword: 'newpassword123',
      };

      mockAdminService.resetPassword.mockRejectedValue(new BadRequestException('Invalid or expired reset token'));

      // Act & Assert
      await expect(controller.resetPassword(resetDto)).rejects.toThrow(BadRequestException);
      await expect(controller.resetPassword(resetDto)).rejects.toThrow('Invalid or expired reset token');
      expect(service.resetPassword).toHaveBeenCalledWith(resetDto);
    });

    it('should throw BadRequestException for expired reset token', async () => {
      // Arrange
      const resetDto: PasswordResetDto = {
        email: 'admin@bagim.az',
        token: 'expired-token',
        newPassword: 'newpassword123',
      };

      mockAdminService.resetPassword.mockRejectedValue(new BadRequestException('Invalid or expired reset token'));

      // Act & Assert
      await expect(controller.resetPassword(resetDto)).rejects.toThrow(BadRequestException);
      await expect(controller.resetPassword(resetDto)).rejects.toThrow('Invalid or expired reset token');
      expect(service.resetPassword).toHaveBeenCalledWith(resetDto);
    });

    it('should throw BadRequestException for weak password', async () => {
      // Arrange
      const resetDto: PasswordResetDto = {
        email: 'admin@bagim.az',
        token: 'valid-token',
        newPassword: '123', // Weak password
      };

      mockAdminService.resetPassword.mockRejectedValue(new BadRequestException('Password must be at least 8 characters long'));

      // Act & Assert
      await expect(controller.resetPassword(resetDto)).rejects.toThrow(BadRequestException);
      await expect(controller.resetPassword(resetDto)).rejects.toThrow('Password must be at least 8 characters long');
      expect(service.resetPassword).toHaveBeenCalledWith(resetDto);
    });
  });
});
