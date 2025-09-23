import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PasswordResetRequestDto {
  @ApiProperty({
    description: 'Admin email address for password reset',
    example: 'admin@bagim.az',
    type: String,
  })
  @IsEmail()
  email: string;
}

export class PasswordResetDto {
  @ApiProperty({
    description: 'Admin email address',
    example: 'admin@bagim.az',
    type: String,
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Password reset token received via email',
    example: 'abc123def456ghi789',
    type: String,
  })
  @IsString()
  token: string;

  @ApiProperty({
    description: 'New password for admin account',
    example: 'newPassword123',
    type: String,
  })
  @IsString()
  newPassword: string;
}
