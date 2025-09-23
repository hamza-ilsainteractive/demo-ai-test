import { Controller, Post, Body, HttpCode, HttpStatus, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { AdminLoginDto } from './dto/admin-login.dto';
import { PasswordResetRequestDto, PasswordResetDto } from './dto/password-reset.dto';
import { LoginResponseDto } from './dto/admin-response.dto';

@ApiTags('admin')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Admin login',
    description: 'Authenticate admin user with email and password. Supports remember me functionality.'
  })
  @ApiBody({ type: AdminLoginDto })
  @ApiResponse({ 
    status: 200, 
    description: 'Login successful',
    type: LoginResponseDto
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Invalid credentials - email not registered, incorrect password, or invalid email'
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Bad request - invalid input data'
  })
  async login(@Body() loginDto: AdminLoginDto): Promise<LoginResponseDto> {
    return await this.adminService.login(loginDto);
  }

  @Post('password-reset/request')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Request password reset',
    description: 'Send password reset email to admin user'
  })
  @ApiBody({ type: PasswordResetRequestDto })
  @ApiResponse({ 
    status: 200, 
    description: 'Password reset email sent successfully'
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Email not registered'
  })
  async requestPasswordReset(@Body() resetDto: PasswordResetRequestDto): Promise<{ message: string }> {
    return await this.adminService.requestPasswordReset(resetDto);
  }

  @Post('password-reset/confirm')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Confirm password reset',
    description: 'Reset admin password using reset token'
  })
  @ApiBody({ type: PasswordResetDto })
  @ApiResponse({ 
    status: 200, 
    description: 'Password reset successfully'
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Invalid or expired reset token'
  })
  async resetPassword(@Body() resetDto: PasswordResetDto): Promise<{ message: string }> {
    return await this.adminService.resetPassword(resetDto);
  }

  @Get('dashboard')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Get admin dashboard data',
    description: 'Retrieve dashboard statistics and overview data for admin'
  })
  @ApiBearerAuth('JWT-auth')
  @ApiResponse({ 
    status: 200, 
    description: 'Dashboard data retrieved successfully'
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - valid JWT token required'
  })
  async getDashboard(): Promise<{ message: string; data: any }> {
    // Dashboard data would be fetched here
    return {
      message: 'Admin dashboard data',
      data: {
        totalUsers: 0,
        totalProperties: 0,
        totalRevenue: 0,
        recentActivity: [],
      },
    };
  }
}
