import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Appointment } from '../../appointments/entities/appointment.entity';

@Entity('doctors')
export class Doctor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  specialization: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column('text', { nullable: true })
  bio: string;

  @Column('real', { default: 0 })
  consultationFee: number;

  @Column('text', { default: '[]' })
  availableHours: string;

  @Column('text', { default: '[]' })
  workingDays: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => Appointment, appointment => appointment.doctor)
  appointments: Appointment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  get fullName(): string {
    return `Dr. ${this.firstName} ${this.lastName}`;
  }

  getAvailableHours(): string[] {
    try {
      return JSON.parse(this.availableHours || '[]');
    } catch {
      return [];
    }
  }

  setAvailableHours(hours: string[]): void {
    this.availableHours = JSON.stringify(hours);
  }

  getWorkingDays(): number[] {
    try {
      return JSON.parse(this.workingDays || '[]');
    } catch {
      return [];
    }
  }

  setWorkingDays(days: number[]): void {
    this.workingDays = JSON.stringify(days);
  }
}
