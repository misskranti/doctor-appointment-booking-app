
import { DataSource } from 'typeorm';
import { Doctor } from '../../doctors/entities/doctor.entity';
import { User } from '../../auth/entities/user.entity';
import * as bcrypt from 'bcryptjs';

const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'database.sqlite',
  entities: [Doctor, User],
  synchronize: true,
});

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log('📦 Database connection established');

    // Create admin user
    const userRepository = AppDataSource.getRepository(User);
    
    const existingAdmin = await userRepository.findOne({
      where: { email: 'admin@hospital.com' }
    });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      
      const adminUser = userRepository.create({
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@hospital.com',
        password: hashedPassword,
        phone: '+1234567890',
        role: 'admin',
      });

      await userRepository.save(adminUser);
      console.log('👤 Admin user created');
    } else {
      console.log('👤 Admin user already exists');
    }

    // Create sample doctors
    const doctorRepository = AppDataSource.getRepository(Doctor);
    
    const existingDoctors = await doctorRepository.count();
    
    if (existingDoctors === 0) {
      const doctors = [
        {
          firstName: 'John',
          lastName: 'Smith',
          specialization: 'Cardiology',
          email: 'john.smith@hospital.com',
          phone: '+1234567891',
          bio: 'Experienced cardiologist with 15+ years of practice',
          consultationFee: 200.00,
          availableHours: JSON.stringify(['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']),
          workingDays: JSON.stringify([1, 2, 3, 4, 5]),
        },
        {
          firstName: 'Sarah',
          lastName: 'Johnson',
          specialization: 'Dermatology',
          email: 'sarah.johnson@hospital.com',
          phone: '+1234567892',
          bio: 'Board-certified dermatologist specializing in skin cancer treatment',
          consultationFee: 150.00,
          availableHours: JSON.stringify(['08:00', '09:00', '10:00', '11:00', '13:00', '14:00']),
          workingDays: JSON.stringify([1, 2, 3, 4, 5]),
        },
      ];

      for (const doctorData of doctors) {
        const doctor = doctorRepository.create(doctorData);
        await doctorRepository.save(doctor);
      }
      console.log('👨‍⚕️ Sample doctors created');
    } else {
      console.log('👨‍⚕️ Doctors already exist');
    }

    console.log('✅ Database seeded successfully!');
    console.log('🔑 Admin credentials: admin@hospital.com / admin123');
    console.log('🌐 API will be available at: http://localhost:3000');
    console.log('📚 Swagger docs at: http://localhost:3000/api/docs');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await AppDataSource.destroy();
  }
}

seed();
