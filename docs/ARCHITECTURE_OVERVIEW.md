# Izzy Learning Platform Architecture Overview

## System Architecture

The Izzy Learning platform follows a microservices-inspired monolith architecture with clear separation of concerns between backend services and frontend applications. The system is designed for scalability, maintainability, and security.

### Backend Architecture (Java Spring Boot)

- **Core Application**: Single Spring Boot application serving as the API gateway and business logic layer
- **Modular Design**: Separate service layers for different domains (Auth, Course, Assessment, Payment, etc.)
- **Data Access**: Spring Data JPA with Hibernate ORM for PostgreSQL interactions
- **Caching Layer**: Redis for session management, caching, and message queuing
- **Search Engine**: Typesense for full-text course search with filtering capabilities
- **File Storage**: Amazon S3 for storing course content (videos, documents, audio files)
- **Media Processing**: FFmpeg-based transcoding pipeline for video content
- **Real-time Communication**: WebSocket support for live features (notifications, live classes, chat)
- **Email Service**: Configurable email service for transactional emails (verification, password reset, notifications)
- **Payment Processing**: Stripe Connect for handling payments, subscriptions, and payouts
- **Monitoring & Logging**: Sentry for error tracking, Datadog for APM and metrics
- **Security**: JWT-based authentication, Spring Security, OWASP Top 10 compliance
- **Java Version**: Java 26 LTS with Virtual Threads (Project Loom) support
- **Spring Boot Version**: 4.1.0 on Jakarta EE 11

### Frontend Architecture (Planned)

- **Student Portal**: Next.js application (React-based) for course consumption and learning
- **Lecturer Portal**: Next.js application for course creation and management
- **Shared Components**: Common UI components and utilities shared between portals
- **State Management**: React Context and custom hooks for application state
- **Styling**: Tailwind CSS or similar utility-first CSS framework
- **Media Players**: Custom video/audio players using Plyr.js, HLS.js for adaptive streaming
- **Rich Text Editing**: TipTap for forum replies and notes
- **File Uploads**: Resumable.js with react-dropzone for chunked uploads
- **Real-time Features**: WebSocket client for live updates and notifications
- **Accessibility**: WCAG 2.1 compliant UI components

### Infrastructure Architecture

- **Containerization**: Docker for local development and ECS/EKS for production deployment
- **Orchestration**: AWS ECS/EKS or Kubernetes for container management
- **Infrastructure as Code**: Terraform for provisioning all cloud resources
- **Networking**: 
  - VPC with public and private subnets
  - Application Load Balancer (ALB) for traffic distribution
  - CloudFront CDN for static assets and media streaming
  - Route 53 for DNS management
- **Database**: 
  - Amazon RDS PostgreSQL (Primary instance)
  - RDS Read Replicas for read-heavy workloads
  - ElastiCache Redis for caching and session storage
- **Storage**:
  - S3 buckets for raw uploads, processed content, and static assets
  - ECR (Elastic Container Registry) for Docker images
- **Security**:
  - IAM roles with least-privilege access
  - Security Groups and Network ACLs
  - WAF (Web Application Firewall) for API protection
  - SSL/TLS termination at ALB and CloudFront
- **CI/CD**: GitHub Actions pipeline for automated testing, building, and deployment
- **Observability**: 
  - CloudWatch for logs and metrics
  - X-Ray for distributed tracing
  - Sentry for frontend error tracking
  - Datadog for application performance monitoring

## Key Architectural Decisions

1. **Monorepo Structure**: Single repository containing all applications and shared libraries for simplified dependency management and atomic commits
2. **API-First Design**: RESTful APIs with clear contracts between backend and frontend
3. **Event-Driven Components**: Use of message queues (Redis-based) for asynchronous processing (transcoding, notifications)
4. **Domain-Driven Design**: Bounded contexts for each major feature area (Auth, Courses, Payments, etc.)
5. **Security by Design**: JWT authentication, input validation, output encoding, and regular security audits
6. **Scalability Patterns**: Horizontal scaling through container orchestration, database read replicas, and CDN caching
7. **Resilience**: Circuit breakers, retry mechanisms, graceful degradation, and comprehensive monitoring
8. **DevOps Practices**: Infrastructure as Code, automated testing, blue-green deployments, and feature flags
9. **Modern Java**: Leveraging Java 26 LTS features including Virtual Threads for improved concurrency
10. **Jakarta EE 11**: Using Jakarta EE 11 namespace standards (jakarta.*) throughout the codebase

## Data Flow Examples

### User Registration Flow
1. Frontend sends registration request to `/auth/register/student`
2. Spring Security validates input and checks for existing user
3. Password encoded with BCrypt and stored in database
4. Email verification token generated and sent via email service
5. User clicks verification link to confirm email
6. Account activated and user can login

### Course Creation Flow
1. Lecturer authenticates via JWT token
2. Lecturer fills course creation form in Next.js frontend
3. Frontend calls `/courses` endpoint to create course metadata
4. For each content type (video/document/audio):
   - Frontend requests presigned S3 URL from backend
   - File uploaded directly to S3 using presigned URL
   - Backend notified via webhook or polling
   - Media worker processes file (transcoding, conversion)
   - Processing status updated in database
5. Course published and made available for enrollment

### Video Streaming Flow
1. Student requests course content via `/courses/:slug/lessons/:id`
2. Backend validates enrollment and returns content metadata
3. Frontend receives signed CloudFront URL for HLS stream
4. Video player (HLS.js) requests manifest from CloudFront
5. CloudFront serves appropriate video segments from S3 origin
6. Adaptive bitrate switching based on network conditions
7. Progress tracked every 10 seconds and saved to database

## Technology Stack Versions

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

## Current Implementation Status

The backend infrastructure is currently implemented with:
- ✅ Java 26 LTS and Spring Boot 4.1.0 configured
- ✅ PostgreSQL 15+ connectivity verified
- ✅ Redis 7+ connectivity verified
- ✅ All core dependencies properly managed via Maven
- ✅ Spring Boot Actuator enabled for monitoring
- ❌ Business logic layer (controllers, services, repositories, entities) to be implemented
- ❌ Frontend applications to be developed
