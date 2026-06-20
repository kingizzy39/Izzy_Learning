# Izzy Learning Platform

A modern e-learning platform built with a microservices architecture, featuring course creation, student enrollment, assessments, and community features. Currently implementing the backend Spring Boot API with planned frontend microservices.

## Current Implementation Status

### ✅ Backend (Spring Boot) - Infrastructure Complete
- **Language**: Java 26 LTS (with Virtual Threads/Project Loom)
- **Framework**: Spring Boot 4.1.0 on Jakarta EE 11
- **Build Tool**: Maven 3.9.12
- **Database**: PostgreSQL 15+ connectivity verified
- **Cache**: Redis 7+ connectivity verified
- **ORM**: Spring Data JPA 4.1.0
- **Validation**: Hibernate Validator 8.0.1.Final
- **Mapping**: MapStruct 1.6.3
- **Utilities**: Guava 33.0.0-jre
- **Migration**: Flyway Core 10.15.0
- **Testing**: JUnit Jupiter 5.10.2, Mockito 5.12.0
- **Monitoring**: Spring Boot Actuator 4.1.0 configured
- **Security**: Spring Security 4.1.0 configured (basic)
- **Configuration**: Sentry & Datadog placeholders ready

### 🔧 Backend Functionality - To Be Implemented
- Controller layer (REST API endpoints)
- Service layer (business logic)
- Repository layer (data access)
- Entity layer (database models)
- DTO layer (data transfer objects)
- Utility classes
- Comprehensive exception handling
- Authentication & authorization (JWT/OAuth2)
- Validation constraints
- Business features (courses, users, lessons, assessments)

### 📱 Frontend - Planned
- Student portal (Next.js 13+, React, TypeScript)
- Lecturer portal (Next.js 13+, React, TypeScript)
- Shared components and types
- State management and API integration

## Technology Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Language Runtime** | Java JDK | 26 (LTS) |
| **Application Framework** | Spring Boot | 4.1.0 |
| **Dependency Management** | Maven | 3.9.12 |
| **ORM/Persistence** | Spring Data JPA | 4.1.0 |
| **Validation** | Hibernate Validator | 8.0.1.Final |
| **Object Mapping** | MapStruct | 1.6.3 |
| **Utility Library** | Guava | 33.0.0-jre |
| **Database Driver** | PostgreSQL JDBC | 42.7.3 |
| **Migration Tool** | Flyway Core | 10.15.0 |
| **Testing Framework** | JUnit Jupiter | 5.10.2 |
| **Mocking Library** | Mockito | 5.12.0 |
| **Build Compiler** | Maven Compiler Plugin | 3.11.0 |
| **Test Execution** | Maven Surefire/Failsafe | 3.2.5 |
| **Resource Processing** | Maven Resources Plugin | 3.3.1 |
| **Application Container** | Spring Boot Maven Plugin | 4.1.0 |
| **Code Quality** | Project Lombok | 1.18.46 |
| **Redis Integration** | Spring Data Redis | 4.1.0 |
| **Security** | Spring Security | 4.1.0 |
| **Actuator/Monitoring** | Spring Boot Actuator | 4.1.0 |
| **Testcontainers** | PostgreSQL Module | 1.19.8 |

## Getting Started

### Prerequisites
- Java 26 JDK
- Maven 3.9.12
- PostgreSQL 15+
- Redis 7+
- Git

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Izzy_Learning
   ```

2. **Install and configure PostgreSQL & Redis** (see [task 8.md](task%208.md) for detailed instructions)
   ```bash
   # Install packages
   sudo apt update && sudo apt install -y postgresql-15 postgresql-client-15 redis-server
   
   # Start services
   sudo service postgresql start
   sudo service redis-server start
   
   # Setup database and user
   sudo -i -u postgres psql -c "CREATE DATABASE izzy_learning_dev;"
   sudo -i -u postgres psql -c "CREATE USER dev_user WITH PASSWORD 'dev_pass';"
   sudo -i -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE izzy_learning_dev TO dev_user;"
   ```

3. **Verify connections**
   ```bash
   # Test PostgreSQL
   psql -h localhost -U dev_user -d izzy_learning_dev -W
   # Password: dev_pass
   
   # Test Redis
   redis-cli ping
   # Should return: PONG
   ```

4. **Run the backend application**
   ```bash
   mvn spring-boot:run -Dspring-boot.run.profiles=dev
   ```
   
   The application will start on port 8081. Currently, only actuator endpoints are available:
   - Health check: `http://localhost:8081/actuator/health`
   - Other actuator endpoints are secured by Spring Security

### Project Structure
```
Izzy_Learning/
├── src/main/java/com/izzy/elearning/
│   ├── ElearningApplication.java
│   ├── config/          # Configuration classes (Security, Redis, Web, etc.)
│   ├── controller/      # To be implemented: REST API controllers
│   ├── dto/             # To be implemented: Data transfer objects
│   ├── entity/          # To be implemented: JPA entities
│   ├── exception/       # To be implemented: Custom exceptions
│   ├── repository/      # To be implemented: Spring Data repositories
│   ├── service/         # To be implemented: Business logic services
│   │   └── impl/        # Service implementations
│   └── util/            # To be implemented: Utility classes
├── src/main/resources/
│   ├── application.yml              # Common configuration
│   ├── application-dev.yml          # Development overrides
│   ├── application-staging.yml      # Staging overrides
│   ├── application-prod.yml         # Production overrides
│   └── db/migration/V1__init.sql    # Database migrations
├── backend/                 # Docker configuration (ready for future use)
├── frontend/
│   ├── student/             # To be implemented: Next.js student portal
│   └── lecturer/            # To be implemented: Next.js lecturer portal
├── shared/                  # To be implemented: Shared TypeScript types
├── infra/                   # To be implemented: Infrastructure as Code (Terraform)
├── docs/                    # Documentation
├── docker-compose.yml       # Ready for Docker deployment
└── pom.xml                  # Maven configuration
```

## Available Endpoints (Currently Limited)
Since the backend is currently infrastructure-only with no business logic implemented:

- **Actuator Endpoints** (secured by Spring Security):
  - `GET /actuator/health` - Returns `{"status":"UP"}`
  - Other actuator endpoints (`/info`, `/metrics`, etc.) return 401 Unauthorized (expected)
  
- **Root Endpoint**:
  - `GET /` - Currently redirects to code-server interface (development environment proxy)

## Next Steps for Implementation

### Immediate Priorities
1. Create entity classes for core domain models
2. Create repository interfaces for data access
3. Create service interfaces and implementations
4. Create DTO classes for API communication
5. Create REST controllers for core functionality

### Core Domain Models to Implement
- User (Student, Lecturer, Admin roles)
- Course and Course Modules
- Lesson and Content Types
- Enrollment and Progress Tracking
- Assessment and Quiz System
- Payment and Subscription (if applicable)
- Communication and Notifications

### Development Workflow
1. Implement backend APIs first (Phase 1)
2. Add comprehensive testing (Phase 2)
3. Develop frontend applications (Phase 3)
4. Implement DevOps and deployment (Phase 4)

## Configuration

### Environment Variables
For different environments, set these variables:
- `SPRING_PROFILES_ACTIVE` (dev/staging/prod, default: dev)
- `SPRING_DATASOURCE_URL` (PostgreSQL connection string)
- `SPRING_DATASOURCE_USERNAME` (database username)
- `SPRING_DATASOURCE_PASSWORD` (database password)
- `SPRING_REDIS_HOST` (Redis host)
- `SPRING_REDIS_PORT` (Redis port, default: 6379)

### Profile-Specific Configuration
- `application-dev.yml`: Local development settings
- `application-staging.yml`: Staging environment overrides
- `application-prod.yml`: Production environment overrides
- `application-test.yml`: Test configuration

## API Documentation
When controllers are implemented, API documentation will be available via:
- Swagger UI: `/swagger-ui.html`
- OpenAPI JSON: `/v3/api-docs`

## Testing
- Run unit tests: `mvn test`
- Run integration tests: `mvn verify`
- Generate test reports: `mvn jacoco:report`

## Database Management
- View migration status: `mvn flyway:info`
- Apply migrations: `mvn flyway:migrate`
- Validate migrations: `mvn flyway:validate`

## Docker Deployment
When ready for containerized deployment:
```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## License
This project is proprietary and confidential.

## Contact
For questions and support, please contact the development team.
