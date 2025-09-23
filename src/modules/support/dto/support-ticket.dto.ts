import { IsEmail, IsString, IsOptional, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSupportTicketDto {
  @ApiProperty({
    description: 'Contact email for support ticket',
    example: 'user@example.com',
    type: String,
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Subject of the support ticket',
    example: 'Login issues with admin portal',
    type: String,
  })
  @IsString()
  subject: string;

  @ApiProperty({
    description: 'Detailed message describing the issue',
    example: 'I am unable to login to the admin portal. Getting error message...',
    type: String,
  })
  @IsString()
  message: string;

  @ApiProperty({
    description: 'Priority level of the support ticket',
    example: 'medium',
    enum: ['low', 'medium', 'high', 'urgent'],
    required: false,
    type: String,
  })
  @IsOptional()
  @IsIn(['low', 'medium', 'high', 'urgent'])
  priority?: string;
}

export class UpdateSupportTicketDto {
  @ApiProperty({
    description: 'Updated subject of the support ticket',
    example: 'Updated: Login issues with admin portal',
    required: false,
    type: String,
  })
  @IsOptional()
  @IsString()
  subject?: string;

  @ApiProperty({
    description: 'Updated message for the support ticket',
    example: 'Additional information about the login issue...',
    required: false,
    type: String,
  })
  @IsOptional()
  @IsString()
  message?: string;

  @ApiProperty({
    description: 'Status of the support ticket',
    example: 'in_progress',
    enum: ['open', 'in_progress', 'resolved', 'closed'],
    required: false,
    type: String,
  })
  @IsOptional()
  @IsIn(['open', 'in_progress', 'resolved', 'closed'])
  status?: string;

  @ApiProperty({
    description: 'Admin response to the support ticket',
    example: 'We have identified the issue and are working on a fix...',
    required: false,
    type: String,
  })
  @IsOptional()
  @IsString()
  adminResponse?: string;

  @ApiProperty({
    description: 'Admin user assigned to handle the ticket',
    example: 'admin@bagim.az',
    required: false,
    type: String,
  })
  @IsOptional()
  @IsString()
  assignedTo?: string;
}
