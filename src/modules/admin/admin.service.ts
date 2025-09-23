import { Injectable, UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { AdminLoginDto } from './dto/admin-login.dto';
import { PasswordResetRequestDto, PasswordResetDto } from './dto/password-reset.dto';
import { AdminResponseDto, LoginResponseDto } from './dto/admin-response.dto';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private adminRepository: Repository<Admin>,
  ) {}

  async validateAdmin(email: string, password: string): Promise<Admin> {
    const admin = await this.adminRepository.findOne({ where: { email } });
    
    if (!admin) {
      throw new UnauthorizedException('Email not registered');
    }

    if (!admin.isActive) {
      throw new UnauthorizedException('Admin account is deactivated');
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Incorrect password');
    }

    return admin;
  }

  async login(loginDto: AdminLoginDto): Promise<LoginResponseDto> {
    try {
      const admin = await this.validateAdmin(loginDto.email, loginDto.password);
      
      // Update last login
      admin.lastLoginAt = new Date();
      
      // Handle remember me functionality
      if (loginDto.rememberMe) {
        admin.rememberToken = crypto.randomBytes(32).toString('hex');
      }
      
      await this.adminRepository.save(admin);

      // Generate JWT token (simplified - in real app use proper JWT)
      const accessToken = this.generateAccessToken(admin);
      
      const adminResponse: AdminResponseDto = {
        id: admin.id,
        email: admin.email,
        firstName: admin.firstName,
        lastName: admin.lastName,
        isActive: admin.isActive,
        isSuperAdmin: admin.isSuperAdmin,
        lastLoginAt: admin.lastLoginAt,
        createdAt: admin.createdAt,
        updatedAt: admin.updatedAt,
      };

      return {
        admin: adminResponse,
        accessToken,
        expiresIn: loginDto.rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60, // 30 days or 1 day
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new BadRequestException('Invalid email address');
    }
  }

  async requestPasswordReset(resetDto: PasswordResetRequestDto): Promise<{ message: string }> {
    const admin = await this.adminRepository.findOne({ where: { email: resetDto.email } });
    
    if (!admin) {
      throw new NotFoundException('Email not registered');
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    admin.passwordResetToken = resetToken;
    admin.passwordResetExpires = resetExpires;
    await this.adminRepository.save(admin);

    // In a real application, send email here
    console.log(`Password reset token for ${admin.email}: ${resetToken}`);

    return { message: 'Password reset email sent' };
  }

  async resetPassword(resetDto: PasswordResetDto): Promise<{ message: string }> {
    const admin = await this.adminRepository.findOne({
      where: {
        email: resetDto.email,
        passwordResetToken: resetDto.token,
      },
    });

    if (!admin || !admin.passwordResetExpires || admin.passwordResetExpires < new Date()) {
      throw new BadRequestException('Invalid or expired reset token');
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(resetDto.newPassword, 10);
    
    admin.password = hashedPassword;
    admin.passwordResetToken = null;
    admin.passwordResetExpires = null;
    
    await this.adminRepository.save(admin);

    return { message: 'Password reset successfully' };
  }

  async findByEmail(email: string): Promise<Admin> {
    return await this.adminRepository.findOne({ where: { email } });
  }

  private generateAccessToken(admin: Admin): string {
    // Simplified token generation - in real app use proper JWT
    const payload = {
      id: admin.id,
      email: admin.email,
      isSuperAdmin: admin.isSuperAdmin,
    };
    return Buffer.from(JSON.stringify(payload)).toString('base64');
  }
}
