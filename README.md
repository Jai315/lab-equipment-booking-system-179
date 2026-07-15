# College Lab Equipment Booking System

A comprehensive full-stack web application for managing college laboratory equipment reservations with an approval workflow system.

## 🚀 Features

### Core Modules
- **Equipment Catalog**: Browse and search available lab equipment with detailed specifications
- **Booking Requests**: Students can request equipment reservations with date ranges and purposes
- **Approval Workflow**: Lab assistants can approve, reject, or manage booking requests
- **Availability Tracking**: Real-time monitoring of equipment availability and status
- **Reports & Analytics**: Comprehensive insights into equipment usage and booking patterns

### Key Features
- User authentication and authorization (JWT-based)
- Role-based access control (Student, Lab Assistant, Admin)
- Real-time availability tracking
- Dynamic filtering and search
- Responsive design with modern UI
- RESTful API architecture
- MySQL database integration

## 🛠️ Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **Spring Security** (with JWT)
- **MySQL Database**
- **Maven** for dependency management

### Frontend
- **React 18**
- **Vite** for build tooling
- **React Router** for navigation
- **Axios** for API calls
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **React Hot Toast** for notifications

## 📋 Prerequisites

- Java Development Kit (JDK) 17 or higher
- Maven 3.6 or higher
- Node.js 18 or higher
- MySQL 8.0 or higher
- Git (optional)

## 🗂️ Project Structure

```
lab-equipment-booking-system/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/labbooking/
│   │   │   │   ├── config/          # Security and JWT configuration
│   │   │   │   ├── controller/      # REST controllers
│   │   │   │   ├── dto/             # Data transfer objects
│   │   │   │   ├── entity/          # JPA entities
│   │   │   │   ├── repository/      # JPA repositories
│   │   │   │   └── service/         # Business logic
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── contexts/        # React contexts
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── utils/           # Utility functions
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## 🚀 Setup Instructions

### 1. Database Setup

1. Install MySQL 8.0 or higher
2. Create a MySQL database (optional - the application will auto-create it)
3. Update database credentials in `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/lab_equipment_booking?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=your_mysql_username
spring.datasource.password=your_mysql_password
```

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build the project with Maven:
```bash
mvn clean install
```

3. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🔐 Default Users

After starting the application, register a new user through the registration page. Available roles:
- **STUDENT**: Can browse equipment and create booking requests
- **LAB_ASSISTANT**: Can approve/reject bookings and manage equipment
- **ADMIN**: Full system access

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Equipment
- `GET /api/equipment` - Get all equipment
- `GET /api/equipment/available` - Get available equipment
- `GET /api/equipment/{id}` - Get equipment by ID
- `POST /api/equipment` - Create new equipment (Admin)
- `PUT /api/equipment/{id}` - Update equipment (Admin)
- `DELETE /api/equipment/{id}` - Delete equipment (Admin)

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/user/{userId}` - Get bookings by user
- `GET /api/bookings/pending` - Get pending bookings
- `POST /api/bookings?userId={id}` - Create booking
- `PUT /api/bookings/{id}/approve?approvedBy={name}` - Approve booking
- `PUT /api/bookings/{id}/reject?rejectionReason={reason}` - Reject booking
- `PUT /api/bookings/{id}/start` - Start booking
- `PUT /api/bookings/{id}/return` - Return equipment
- `PUT /api/bookings/{id}/cancel` - Cancel booking

### Users
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

## 🎨 User Interface

### Pages
1. **Dashboard**: Overview of system statistics and quick actions
2. **Equipment Catalog**: Browse and search available equipment
3. **My Bookings**: View and manage personal booking requests
4. **Approvals**: Lab assistants can review and approve/reject requests
5. **Availability**: Real-time equipment availability tracking
6. **Reports**: Analytics and usage reports with export functionality

## 🔧 Configuration

### Backend Configuration
Edit `backend/src/main/resources/application.properties`:

```properties
# Server Port
server.port=8080

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/lab_equipment_booking
spring.datasource.username=root
spring.datasource.password=root

# JWT Configuration
jwt.secret=your_secret_key
jwt.expiration=86400000

# CORS Configuration
cors.allowed.origins=http://localhost:5173,http://localhost:3000
```

### Frontend Configuration
Edit `frontend/src/services/api.js` to change API base URL:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 📦 Building for Production

### Backend
```bash
cd backend
mvn clean package
java -jar target/lab-equipment-booking-system-1.0.0.jar
```

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in the `dist` directory.

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MySQL is running
   - Check database credentials in application.properties
   - Verify the database exists or set `createDatabaseIfNotExist=true`

2. **Port Already in Use**
   - Change server port in application.properties
   - Change frontend port in vite.config.js

3. **CORS Errors**
   - Ensure frontend URL is in `cors.allowed.origins`
   - Check that the backend CORS configuration is correct

4. **JWT Token Issues**
   - Verify JWT secret is consistent
   - Check token expiration time

## 📝 License

This project is for educational purposes.

## 👥 Contributing

This is a demonstration project. For improvements:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📞 Support

For issues or questions, please refer to the documentation or contact the development team.

## 🎯 Future Enhancements

- Email notifications for booking status changes
- Equipment maintenance scheduling
- Advanced reporting with charts
- Mobile application
- Integration with college student information system
- Equipment checkout/return QR code scanning
- Fine calculation for overdue returns
- Equipment reservation calendar view

---

**Built with ❤️ for College Lab Management**
