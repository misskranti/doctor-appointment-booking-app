import { IsString, IsEmail, IsDateString, IsUUID, IsOptional, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAppointmentDto {
  @ApiProperty({ example: 'Jane Doe' })
  @IsString()
  patientName: string;

  @ApiProperty({ example: 'jane.doe@email.com' })
  @IsEmail()
  patientEmail: string;

  @ApiProperty({ example: '+1234567890' })
  @IsString()
  patientPhone: string;

  @ApiProperty({ example: '2024-01-15' })
  @IsDateString()
  appointmentDate: string;

  @ApiProperty({ example: '10:00' })
  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'appointmentTime must be in HH:MM format',
  })
  appointmentTime: string;

  @ApiProperty({ example: 'uuid-of-doctor' })
  @IsUUID()
  doctorId: string;

  @ApiProperty({ example: 'Regular checkup', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
