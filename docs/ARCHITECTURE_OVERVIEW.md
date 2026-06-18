# E-Learning Platform Architecture Overview

## System Architecture

The e-learning platform follows a microservices-inspired monolith architecture with clear separation of concerns between backend services and frontend applications. The system is designed for scalability, maintainability, and security.

### Backend Architecture (Java Spring Boot)

- **Core Application**: Single Spring Boot application serving as the API gateway and business logic layer
- **Modular Design**: Separate service layers for different domains (Auth, Course, Assessment, Payment, etc.)
- **Data Access**: Spring Data JPA with Hibernate ORM for PostgreSQL interactions
- **Caching Layer**: Redis for session management, caching, and message queuing (BullMQ)
- **Search Engine**: Typesense for full-text course search with filtering capabilities
- **File Storage**: Amazon S3 for storing course content (videos, documents, audio files)
- **Media Processing**: FFmpeg-based transcoding pipeline for video content
- **Real-time Communication**: Socket.io for live features (notifications, live classes, chat)
- **Email Service**: Resend for transactional emails (verification, password reset, notifications)
- **Payment Processing**: Stripe Connect for handling payments, subscriptions, and payouts
- **Monitoring & Logging**: Sentry for error tracking, Datadog for APM and metrics
- **Security**: JWT-based authentication with RS256 signing, Spring Security, OWASP Top 10 compliance

### Frontend Architecture

- **Student Portal**: Next.js application (React-based) for course consumption and learning
- **Lecturer Portal**: Next.js application for course creation and management
- **Shared Components**: Common UI components and utilities shared between portals
- **State Management**: React Context and custom hooks for application state
- **Styling**: Tailwind CSS or similar utility-first CSS framework
- **Media Players**: Custom video/audio players using Plyr.js, HLS.js for adaptive streaming
- **Rich Text Editing**: TipTap for forum replies and notes
- **File Uploads**: Resumable.js with react-dropzone for chunked uploads
- **Real-time Features**: Socket.io client for live updates and notifications
- **Accessibility**: WCAG 2.1 compliant UI components

### Infrastructure Architecture

- **Containerization**: Docker for local development and ECS for production deployment
- **Orchestration**: AWS ECS (Elastic Container Service) for container management
- **Infrastructure as Code**: Terraform for provisioning all AWS resources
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

### Key Architectural Decisions

1. **Monorepo Structure**: Single repository containing all applications and shared libraries for simplified dependency management and atomic commits
2. **API-First Design**: RESTful APIs with clear contracts between backend and frontend
3. **Event-Driven Components**: Use of message queues (BullMQ/Redis) for asynchronous processing (transcoding, notifications)
4. **Domain-Driven Design**: Bounded contexts for each major feature area (Auth, Courses, Payments, etc.)
5. **Security by Design**: JWT authentication, input validation, output encoding, and regular security audits
6. **Scalability Patterns**: Horizontal scaling through container orchestration, database read replicas, and CDN caching
7. **Resilience**: Circuit breakers, retry mechanisms, graceful degradation, and comprehensive monitoring
8. **DevOps Practices**: Infrastructure as Code, automated testing, blue-green deployments, and feature flags

## Data Flow Examples

### User Registration Flow
1. Frontend sends registration request to `/auth/register/student`
2. Spring Security validates input and checks for existing user
3. Password encoded with BCrypt and stored in database
4. Email verification token generated and sent via Resend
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
