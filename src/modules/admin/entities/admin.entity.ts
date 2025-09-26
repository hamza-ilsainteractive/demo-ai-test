import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { IsEmail, IsString, IsBoolean, IsOptional, IsDate, Length, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

@Entity('admins')
export class Admin {
  @ApiProperty({ description: 'Admin ID', example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    description: 'Admin email address',
    example: 'admin@bagim.az',
    maxLength: 255,
  })
  @Column({ unique: true, length: 255 })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @Length(5, 255, { message: 'Email must be between 5 and 255 characters' })
  email: string;

  @ApiProperty({
    description: 'Admin password (hashed)',
    example: '$2b$10$...',
    maxLength: 255,
  })
  @Column({ length: 255 })
  @IsString({ message: 'Password must be a string' })
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  @MaxLength(255, { message: 'Password cannot exceed 255 characters' })
  password: string;

  @ApiProperty({
    description: 'Admin first name',
    example: 'John',
    maxLength: 100,
  })
  @Column({ length: 100 })
  @IsString({ message: 'First name must be a string' })
  @Length(2, 100, {
    message: 'First name must be between 2 and 100 characters',
  })
  firstName: string;

  @ApiProperty({
    description: 'Admin last name',
    example: 'Doe',
    maxLength: 100,
  })
  @Column({ length: 100 })
  @IsString({ message: 'Last name must be a string' })
  @Length(2, 100, { message: 'Last name must be between 2 and 100 characters' })
  lastName: string;

  @ApiProperty({
    description: 'Admin account status',
    example: true,
    default: true,
  })
  @Column({ default: true })
  @IsBoolean({ message: 'isActive must be a boolean value' })
  isActive: boolean;

  @ApiProperty({
    description: 'Super admin privileges',
    example: false,
    default: false,
  })
  @Column({ default: false })
  @IsBoolean({ message: 'isSuperAdmin must be a boolean value' })
  isSuperAdmin: boolean;

  @ApiProperty({
    description: 'Last login timestamp',
    example: '2024-01-15T10:30:00Z',
    nullable: true,
  })
  @Column({ nullable: true })
  @IsOptional()
  @IsDate({ message: 'lastLoginAt must be a valid date' })
  lastLoginAt: Date;

  @ApiProperty({
    description: 'Remember me token',
    example: 'abc123def456ghi789',
    nullable: true,
    maxLength: 255,
  })
  @Column({ nullable: true, length: 255 })
  @IsOptional()
  @IsString({ message: 'Remember token must be a string' })
  @MaxLength(255, { message: 'Remember token cannot exceed 255 characters' })
  rememberToken: string;

  @ApiProperty({
    description: 'Password reset token',
    example: 'reset123token456',
    nullable: true,
    maxLength: 255,
  })
  @Column({ nullable: true, length: 255 })
  @IsOptional()
  @IsString({ message: 'Password reset token must be a string' })
  @MaxLength(255, {
    message: 'Password reset token cannot exceed 255 characters',
  })
  passwordResetToken: string;

  @ApiProperty({
    description: 'Password reset token expiration',
    example: '2024-01-16T10:30:00Z',
    nullable: true,
  })
  @Column({ nullable: true })
  @IsOptional()
  @IsDate({ message: 'Password reset expiration must be a valid date' })
  passwordResetExpires: Date;

  @ApiProperty({
    description: 'Account creation timestamp',
    example: '2024-01-01T00:00:00Z',
  })
  @CreateDateColumn()
  @IsDate({ message: 'Created at must be a valid date' })
  createdAt: Date;

  @ApiProperty({
    description: 'Last update timestamp',
    example: '2024-01-15T10:30:00Z',
  })
  @UpdateDateColumn()
  @IsDate({ message: 'Updated at must be a valid date' })
  updatedAt: Date;
}
