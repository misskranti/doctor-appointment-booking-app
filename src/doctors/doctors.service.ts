import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './entities/doctor.entity';
import { CreateDoctorDto } from './dto/create-doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor)
    private doctorsRepository: Repository<Doctor>,
  ) {}

  async create(createDoctorDto: CreateDoctorDto): Promise<Doctor> {
    const doctor = this.doctorsRepository.create({
      ...createDoctorDto,
      availableHours: JSON.stringify(createDoctorDto.availableHours),
      workingDays: JSON.stringify(createDoctorDto.workingDays),
    });
    return await this.doctorsRepository.save(doctor);
  }

  async findAll() {
    const doctors = await this.doctorsRepository.find({
      where: { isActive: true },
      order: { firstName: 'ASC' },
    });

    return {
      data: doctors.map(doctor => ({
        ...doctor,
        availableHours: doctor.getAvailableHours(),
        workingDays: doctor.getWorkingDays(),
      })),
    };
  }

  async findOne(id: string): Promise<Doctor> {
    const doctor = await this.doctorsRepository.findOne({
      where: { id, isActive: true },
    });

    if (!doctor) {
      throw new NotFoundException(`Doctor with ID ${id} not found`);
    }

    return doctor;
  }

  async getAvailableSlots(doctorId: string, date: string) {
    const doctor = await this.findOne(doctorId);
    const appointmentDate = new Date(date);
    const dayOfWeek = appointmentDate.getDay();
    const workingDays = doctor.getWorkingDays();

    // Check if doctor works on this day
    if (!workingDays.includes(dayOfWeek)) {
      return {
        date,
        availableSlots: [],
        message: 'Doctor is not available on this day',
      };
    }

    // For now, return all available hours (we'll add booking logic later)
    const availableHours = doctor.getAvailableHours();

    return {
      date,
      availableSlots: availableHours,
      doctorName: doctor.fullName,
      consultationFee: doctor.consultationFee,
    };
  }
}
