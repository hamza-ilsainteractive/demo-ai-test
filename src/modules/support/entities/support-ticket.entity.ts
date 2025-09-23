import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { IsEmail, IsString, IsOptional, IsDate, Length, MinLength, MaxLength, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

@Entity('support_tickets')
export class SupportTicket {
  @ApiProperty({ description: 'Support ticket ID', example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ 
    description: 'Contact email for support ticket', 
    example: 'user@example.com',
    maxLength: 255
  })
  @Column({ length: 255 })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @Length(5, 255, { message: 'Email must be between 5 and 255 characters' })
  email: string;

  @ApiProperty({ 
    description: 'Subject of the support ticket', 
    example: 'Login issues with admin portal',
    maxLength: 200
  })
  @Column({ length: 200 })
  @IsString({ message: 'Subject must be a string' })
  @Length(5, 200, { message: 'Subject must be between 5 and 200 characters' })
  subject: string;

  @ApiProperty({ 
    description: 'Detailed message describing the issue', 
    example: 'I am unable to login to the admin portal. Getting error message...',
    maxLength: 5000
  })
  @Column('text')
  @IsString({ message: 'Message must be a string' })
  @MinLength(10, { message: 'Message must be at least 10 characters long' })
  @MaxLength(5000, { message: 'Message cannot exceed 5000 characters' })
  message: string;

  @ApiProperty({ 
    description: 'Status of the support ticket', 
    example: 'open',
    enum: ['open', 'in_progress', 'resolved', 'closed'],
    default: 'open'
  })
  @Column({ default: 'open', length: 20 })
  @IsString({ message: 'Status must be a string' })
  @IsIn(['open', 'in_progress', 'resolved', 'closed'], { 
    message: 'Status must be one of: open, in_progress, resolved, closed' 
  })
  status: string;

  @ApiProperty({ 
    description: 'Priority level of the support ticket', 
    example: 'medium',
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'low'
  })
  @Column({ default: 'low', length: 10 })
  @IsString({ message: 'Priority must be a string' })
  @IsIn(['low', 'medium', 'high', 'urgent'], { 
    message: 'Priority must be one of: low, medium, high, urgent' 
  })
  priority: string;

  @ApiProperty({ 
    description: 'Admin response to the support ticket', 
    example: 'We have identified the issue and are working on a fix...',
    nullable: true,
    maxLength: 5000
  })
  @Column({ nullable: true, type: 'text' })
  @IsOptional()
  @IsString({ message: 'Admin response must be a string' })
  @MaxLength(5000, { message: 'Admin response cannot exceed 5000 characters' })
  adminResponse: string;

  @ApiProperty({ 
    description: 'Admin user assigned to handle the ticket', 
    example: 'admin@bagim.az',
    nullable: true,
    maxLength: 255
  })
  @Column({ nullable: true, length: 255 })
  @IsOptional()
  @IsString({ message: 'Assigned to must be a string' })
  @IsEmail({}, { message: 'Assigned to must be a valid email address' })
  @MaxLength(255, { message: 'Assigned to cannot exceed 255 characters' })
  assignedTo: string;

  @ApiProperty({ 
    description: 'Support ticket creation timestamp', 
    example: '2024-01-15T10:30:00Z'
  })
  @CreateDateColumn()
  @IsDate({ message: 'Created at must be a valid date' })
  createdAt: Date;

  @ApiProperty({ 
    description: 'Last update timestamp', 
    example: '2024-01-15T10:30:00Z'
  })
  @UpdateDateColumn()
  @IsDate({ message: 'Updated at must be a valid date' })
  updatedAt: Date;
}
