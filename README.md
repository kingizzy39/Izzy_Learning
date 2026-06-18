# E-Learning Platform

A comprehensive e-learning platform built with a microservices architecture, featuring course creation, student enrollment, assessments, payments, and community features.

## Technology Stack

- **Backend**: Java 21, Spring Boot 3.x, Maven
- **Frontend**: Next.js 13+, React, TypeScript
- **Database**: PostgreSQL
- **Cache**: Redis
- **Infrastructure**: AWS (ECS, RDS, S3, CloudFront, etc.), Terraform
- **DevOps**: Docker, Docker Compose, GitHub Actions
- **Other**: Flyway (DB migrations), JWT (authentication), Stripe (payments), Typesense (search)

## Getting Started

### Prerequisites

- Java 21 JDK
- Node.js 20+ and npm
- Docker and Docker Compose
- AWS account (for deployment)
- Terraform 1.5+

### Local Development

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd e-learning-platform
   ```

2. Set up environment variables:
   Copy `.env.example` to `.env` and fill in the required values.

3. Start the backend and required services:
   ```bash
   docker-compose up -d postgres redis
   cd backend
   mvn spring-boot:run
   ```

4. Start the frontend applications:
   ```bash
   # In a new terminal
   cd frontend/student
   npm install
   npm run dev

   # In another terminal
   cd frontend/lecturer
   npm install
   npm run dev
   ```

### Project Structure

- `backend/` - Spring Boot backend API
- `frontend/student/` - Next.js student portal
- `frontend/lecturer/` - Next.js lecturer portal
- `shared/` - Shared TypeScript types, utilities, and components
- `infra/` - Infrastructure as Code (Terraform)
- `docs/` - Documentation

## License

This project is proprietary and confidential.

## Contact

For questions and support, please contact the development team.