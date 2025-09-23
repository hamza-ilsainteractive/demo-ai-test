import { ApiProperty } from '@nestjs/swagger';

export class AdminResponseDto {
  @ApiProperty({ description: 'Admin ID', example: 1 })
  id: number;

  @ApiProperty({ description: 'Admin email', example: 'admin@bagim.az' })
  email: string;

  @ApiProperty({ description: 'Admin first name', example: 'John' })
  firstName: string;

  @ApiProperty({ description: 'Admin last name', example: 'Doe' })
  lastName: string;

  @ApiProperty({ description: 'Admin account status', example: true })
  isActive: boolean;

  @ApiProperty({ description: 'Super admin privileges', example: false })
  isSuperAdmin: boolean;

  @ApiProperty({ description: 'Last login timestamp', example: '2024-01-15T10:30:00Z' })
  lastLoginAt: Date;

  @ApiProperty({ description: 'Account creation date', example: '2024-01-01T00:00:00Z' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update date', example: '2024-01-15T10:30:00Z' })
  updatedAt: Date;
}

export class LoginResponseDto {
  @ApiProperty({ description: 'Admin user information', type: AdminResponseDto })
  admin: AdminResponseDto;

  @ApiProperty({ description: 'JWT access token', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  accessToken: string;

  @ApiProperty({ description: 'JWT refresh token (optional)', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...', required: false })
  refreshToken?: string;

  @ApiProperty({ description: 'Token expiration time in seconds', example: 86400 })
  expiresIn: number;
}
