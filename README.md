# 🩺 Doctor Appointment Booking System

A comprehensive NestJS backend system for managing doctor appointments with PostgreSQL database.

## 🚀 Features

- **Doctor Management**: CRUD operations for doctors with specializations
- **Appointment Booking**: Book, view, and cancel appointments
- **Time Slot Management**: Check available slots and prevent double booking
- **Authentication**: JWT-based authentication system
- **Validation**: Input validation with class-validator
- **Documentation**: Swagger/OpenAPI documentation
- **Database**: PostgreSQL with TypeORM
- **Pagination**: Paginated responses for large datasets
- **Filtering**: Filter doctors by specialization and search

## 🛠️ Tech Stack

- **Framework**: NestJS (TypeScript)
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Authentication**: JWT + Passport
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🔧 Installation & Setup

### 1. Clone the repository
bash
git clone https://github.com/misskranti/Doctor-Appointment-Booking.git
cd Doctor-Appointment-Booking


### 2. Install dependencies
bash
npm install


### 3. Database Setup
bash
# Create PostgreSQL database
createdb doctor_appointment_db

# Or using psql
psql -U postgres
CREATE DATABASE doctor_appointment_db;
\q


### 4. Environment Configuration
bash
# Copy environment file
cp .env.example .env

# Update .env with your database credentials


### 5. Run Database Migrations
bash
# The app will auto-sync tables in development mode
npm run start:dev


### 6. Seed Database (Optional)
bash
npm run seed


## 🚀 Running the Application

### Development
bash
npm run start:dev


### Production
bash
npm run build
npm run start:prod


The application will be available at:
- **API**: http://localhost:3000
- **Swagger Documentation**: http://localhost:3000/api/docs

## 📚 API Endpoints

### Authentication
- \`POST /api/auth/register\` - Register new user
- \`POST /api/auth/login\` - Login user

### Doctors
- \`GET /api/doctors\` - Get all doctors (with pagination & filtering)
- \`GET /api/doctors/:id\` - Get doctor by ID
- \`POST /api/doctors\` - Create new doctor (requires auth)
- \`GET /api/doctors/:id/available-slots?date=YYYY-MM-DD\` - Get available slots

### Appointments
- \`GET /api/appointments\` - Get all appointments (with pagination & filtering)
- \`GET /api/appointments/:id\` - Get appointment by ID
- \`POST /api/appointments\` - Book new appointment
- \`PATCH /api/appointments/:id/cancel\` - Cancel appointment

## 🔍 API Usage Examples

### 1. Register a User
bash
curl -X POST http://localhost:3000/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@email.com",
    "password": "password123",
    "phone": "+1234567890"
  }'


### 2. Get All Doctors
bash
curl -X GET "http://localhost:3000/api/doctors?specialization=Cardiology&page=1&limit=10"


### 3. Check Available Slots
bash
curl -X GET "http://localhost:3000/api/doctors/{doctor-id}/available-slots?date=2024-01-15"


### 4. Book an Appointment
bash
curl -X POST http://localhost:3000/api/appointments \\
  -H "Content-Type: application/json" \\
  -d '{
    "patientName": "Jane Doe",
    "patientEmail": "jane.doe@email.com",
    "patientPhone": "+1234567890",
    "appointmentDate": "2024-01-15",
    "appointmentTime": "10:00",
    "doctorId": "doctor-uuid-here",
    "notes": "Regular checkup"
  }'


## 🏗️ System Design

### Database Schema
- **doctors**: Store doctor information, specializations, and availability
- **appointments**: Store appointment details with foreign key to doctors
- **users**: Store user authentication information

### Business Logic
- **Double Booking Prevention**: Check existing appointments before booking
- **Time Slot Validation**: Ensure requested time is in doctor's available hours
- **Working Days Check**: Validate appointment date against doctor's working days

### API Design Principles
- RESTful endpoints with proper HTTP methods
- Consistent response format
- Proper error handling with meaningful messages
- Input validation using DTOs
- Pagination for large datasets

## 🧪 Testing

bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov


## 📝 Environment Variables

env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=doctor_appointment_db
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
PORT=3000


## 🔒 Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:


Authorization: Bearer <your-jwt-token>


## 📊 Database Seeding

The seed script creates:
- 1 Admin user (admin@hospital.com / admin123)
- 4 Sample doctors with different specializations
- Proper working hours and days setup

## 🚀 Deployment

### Using Docker (Optional)
bash
# Build image
docker build -t doctor-appointment-api .

# Run with docker-compose
docker-compose up -d


### Environment Setup for Production
- Set \`NODE_ENV=production\`
- Use strong JWT secret
- Configure proper database credentials
- Enable SSL for database connections

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add some amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request



