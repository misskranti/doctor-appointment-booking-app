import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, JoinColumn } from 'typeorm';
import { Doctor } from '../../doctors/entities/doctor.entity';

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  patientName: string;

  @Column()
  patientEmail: string;

  @Column()
  patientPhone: string;

  @Column('date')
  appointmentDate: Date;

  @Column()
  appointmentTime: string;

  @Column({
    type: 'text',
    default: 'scheduled',
  })
  status: string;

  @Column('text', { nullable: true })
  notes: string;

  @Column('real')
  fee: number;

  @ManyToOne(() => Doctor, doctor => doctor.appointments, { eager: true })
  @JoinColumn({ name: 'doctorId' })
  doctor: Doctor;

  @Column()
  doctorId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
