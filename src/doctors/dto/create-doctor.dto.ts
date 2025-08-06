import { IsString, IsEmail, IsArray, IsNumber, IsOptional, IsBoolean, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDoctorDto {
  @ApiProperty({ example: 'John' })
  @IsString()
  firstName: string;

  @ApiProperty({ example: 'Smith' })
  @IsString()
  lastName: string;

  @ApiProperty({ example: 'Cardiology' })
  @IsString()
  specialization: string;

  @ApiProperty({ example: 'john.smith@hospital.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+1234567890' })
  @IsString()
  phone: string;

  @ApiProperty({ example: 'Experienced cardiologist with 10+ years of practice', required: false })
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiProperty({ example: 150.00 })
  @IsNumber()
  @Min(0)
  consultationFee: number;

  @ApiProperty({ example: ['09:00', '10:00', '11:00', '14:00', '15:00'] })
  @IsArray()
  @IsString({ each: true })
  availableHours: string[];

  @ApiProperty({ example: [1, 2, 3, 4, 5], description: 'Working days (0=Sunday, 1=Monday, ..., 6=Saturday)' })
  @IsArray()
  @IsNumber({}, { each: true })
  @Min(0, { each: true })
  @Max(6, { each: true })
  workingDays: number[];

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
