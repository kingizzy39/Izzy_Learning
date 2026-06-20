# Phase 0: Foundation & Project Setup Implementation Plan

## Overview
This plan details the implementation of Phase 0 (Foundation & Project Setup) for the E-Learning Platform. The goal is to establish a working development environment, CI/CD pipeline, and basic infrastructure with a deployable "Hello World" application over 2 weeks (Weeks 1-2).

## Task Breakdown

### Task 1: Initialize GitHub Monorepo
- **Objective**: Create the GitHub repository with monorepo structure for backend and frontend applications
- **Files to create**:
  - `.gitignore` (backend, frontend, IDE, OS-specific)
  - `README.md` (project overview, setup instructions)
  - Directory structure: `backend/`, `frontend/student/`, `frontend/lecturer/`, `shared/`, `infra/`, `docs/`
- **Technologies needed**: Git, GitHub
- **Dependencies**: None (starting point)
- **Estimated effort**: 2 hours

### Task 2: AWS Account Initial Configuration
- **Objective**: Set up AWS account with billing alerts, IAM roles, and basic security configurations
- **Files to create**: None (AWS console configuration)
- **Technologies needed**: AWS Account, IAM
- **Dependencies**: None
- **Estimated effort**: 3 hours
  - Enable MFA for root account
  - Create IAM admin user with least-privilege access
  - Set up billing alarms and budgets
  - Configure default region
  - Set up AWS CLI credentials

### Task 3: Domain and DNS Configuration
- **Objective**: Register domain and configure DNS settings using Cloudflare (or Route 53)
- **Files to create**: None (DNS provider configuration)
- **Technologies needed**: Domain registrar, Cloudflare (or AWS Route 53)
- **Dependencies**: Task 2 (AWS account for potential Route 53 use)
- **Estimated effort**: 2 hours
  - Register domain name (if not already owned)
  - Configure DNS nameservers to point to Cloudflare (or set up Route 53 hosted zone)
  - Create basic DNS records (placeholder for future subdomains)

### Task 4: Terraform Backend Configuration
- **Objective**: Set up Terraform state management using S3 backend with DynamoDB locking
- **Files to create**:
  - `infra/terraform/` directory
  - `infra/terraform/backend.tf` (S3 backend configuration)
  - `infra/terraform/providers.tf` (AWS and Terraform version configuration)
- **Technologies needed**: Terraform 1.5+, AWS S3, DynamoDB
- **Dependencies**: Task 2 (AWS account)
- **Estimated effort**: 3 hours
  - Create S3 bucket for Terraform state (with versioning enabled)
  - Create DynamoDB table for state locking
  - Configure Terraform backend to use these resources
  - Initialize Terraform working directory

### Task 5: Core Infrastructure Provisioning
- **Objective**: Provision foundational AWS infrastructure (VPC, RDS, ElastiCache, S3, ECR) using Terraform
- **Files to create**:
  - `infra/terraform/vpc.tf` (VPC with public/private subnets)
  - `infra/terraform/rds.tf` (PostgreSQL RDS instance)
  - `infra/terraform/elasticache.tf` (Redis ElastiCache cluster)
  - `infra/terraform/s3.tf` (S3 buckets for uploads, processed content, static assets)
  - `infra/terraform/ecr.tf` (ECR repositories for backend/frontend images)
  - `infra/terraform/security_groups.tf` (Security groups for RDS, ElastiCache, ECS)
  - `infra/terraform/variables.tf` (input variables)
  - `infra/terraform/outputs.tf` (output values for other modules)
- **Technologies needed**: Terraform, AWS (VPC, RDS, ElastiCache, S3, ECR, IAM)
- **Dependencies**: Task 4 (Terraform backend configured)
- **Estimated effort**: 8 hours
  - Write Terraform modules for each component
  - Configure appropriate security groups and IAM roles
  - Set up RDS with backup retention, multi-AZ (for staging)
  - Configure S3 buckets with appropriate policies and lifecycle rules
  - Create ECR repositories with image scanning enabled
  - Apply Terraform configuration to provision resources

### Task 6: Spring Boot Backend Project Initialization
- **Objective**: Generate and configure the Spring Boot backend application
- **Files to create**:
  - `backend/pom.xml` (Maven configuration)
  - `backend/src/main/java/com/izzy/learning/ElearningApplication.java` (main class)
  - `backend/src/main/resources/application.yml` (base configuration)
  - `backend/src/main/resources/application-dev.yml` (development profile)
  - `backend/src/main/resources/application-staging.yml` (staging profile)
  - `backend/src/main/resources/application-prod.yml` (production profile)
  - `backend/src/main/resources/db/migration/` directory (for Flyway)
- **Technologies needed**: Java 21, Spring Boot 3.x, Maven, Spring Initializr
- **Dependencies**: None (can start after repo initialization)
- **Estimated effort**: 4 hours
  - Use Spring Initializr to generate base project (Web, JPA, Security, Flyway, PostgreSQL)
  - Configure Maven properties for Java 21
  - Set up basic package structure
  - Create main application class
  - Configure basic application.yml with placeholders for datasource, JWT, etc.

### Task 7: Backend Maven Configuration and Dependencies
- **Objective**: Configure Maven dependencies and plugins for the backend project
- **Files to modify**:
  - `backend/pom.xml` (add dependencies and plugins)
- **Technologies needed**: Maven, Spring Boot, Spring Data JPA, Spring Security, JWT, Flyway, PostgreSQL, Lombok, MapStruct, TestContainers
- **Dependencies**: Task 6 (Spring Boot project initialized)
- **Estimated effort**: 3 hours
  - Add core Spring Boot dependencies
  - Add Spring Data JPA and PostgreSQL driver
  - Add Spring Security and JWT dependencies
  - Add Flyway for database migrations
  - Add Lombok and MapStruct for code generation
  - Add TestContainers, JUnit 5, Mockito for testing
  - Configure Maven Compiler Plugin for Java 21
  - Configure Maven Surefire Plugin for test execution
  - Add Spring Boot Maven Plugin for building executable JAR

### Task 8: Local Development Environment Setup (Docker Compose)
- **Objective**: Create Docker Compose configuration for local development (PostgreSQL, Redis, backend)
- **Files to create**:
  - `docker-compose.yml` (services: postgres, redis, backend)
  - `backend/Dockerfile` (for building backend image)
  - `backend/src/main/resources/application-docker.yml` (Docker-specific config)
- **Technologies needed**: Docker, Docker Compose, PostgreSQL, Redis
- **Dependencies**: Task 6 (backend project exists)
- **Estimated effort**: 4 hours
  - Create Dockerfile for backend (based on eclipse-temurin:21-jre)
  - Configure docker-compose.yml with:
    - PostgreSQL 15+ service with persistent volume
    - Redis 7+ service
    - Backend service (built from Dockerfile, depends on db and redis)
  - Set up network configuration for inter-service communication
  - Create application-docker.yml with datasource pointing to docker-compose services
  - Test `docker-compose up` and `mvn spring-boot:run` locally

### Task 9: Frontend Applications Initialization
- **Objective**: Initialize Next.js applications for student and lecturer portals
- **Files to create**:
  - `frontend/student/package.json` (with Next.js, React, TypeScript dependencies)
  - `frontend/student/tsconfig.json` (TypeScript configuration)
  - `frontend/student/tailwind.config.js` (Tailwind CSS configuration)
  - `frontend/student/postcss.config.js` (PostCSS configuration)
  - `frontend/student/app/` directory (basic Next.js app structure)
  - Similar structure for `frontend/lecturer/`
  - `shared/components/` directory (for shared UI components)
  - `shared/lib/` directory (for shared utilities, API clients)
- **Technologies needed**: Node.js 20+, Next.js 13+, TypeScript, Tailwind CSS
- **Dependencies**: Task 1 (repo initialized)
- **Estimated effort**: 6 hours
  - Initialize two separate Next.js apps (student and lecturer) using `create-next-app`
  - Configure TypeScript with strict mode
  - Set up Tailwind CSS with custom color scheme
  - Configure PostCSS for autoprefixing
  - Create basic app structure with layout, page, and loading files
  - Set up shared components and lib directories
  - Configure path aliases in tsconfig.json for shared imports
  - Install ESLint and Prettier as dev dependencies

### Task 10: Frontend Tooling Configuration
- **Objective**: Configure ESLint, Prettier, and related frontend development tools
- **Files to create**:
  - `frontend/student/.eslintrc.json`
  - `frontend/student/.prettierrc`
  - `frontend/lecturer/.eslintrc.json`
  - `frontend/lecturer/.prettierrc`
  - `shared/.eslintrc.json` (optional, for shared code)
  - `package.json` scripts for linting and formatting
- **Technologies needed**: ESLint, Prettier, TypeScript-ESLint parser, eslint-plugin-react
- **Dependencies**: Task 9 (frontend apps initialized)
- **Estimated effort**: 3 hours
  - Configure ESLint with recommended rules for TypeScript and React
  - Set up Prettier configuration (semi-colons, single quotes, trailing commas)
  - Configure eslint-config-prettier to disable conflicting rules
  - Set up husky and lint-staged for pre-commit hooks (optional but recommended)
  - Add lint and format scripts to package.json
  - Test linting and formatting on sample files

### Task 11: GitHub Actions CI/CD Pipeline Configuration
- **Objective**: Set up GitHub Actions workflow for building, testing, and deploying applications
- **Files to create**:
  - `.github/workflows/ci-cd.yml` (main workflow)
  - `.github/workflows/staging-deploy.yml` (optional, for auto-deploy to staging)
  - `.github/dependabot.yml` (dependency updates)
- **Technologies needed**: GitHub Actions, Docker, AWS ECR, ECS
- **Dependencies**: 
  - Task 5 (ECR repositories exist via Terraform)
  - Task 6-10 (applications exist to build/test)
- **Estimated effort**: 5 hours
  - Configure workflow triggers (push to main, pull requests)
  - Set up jobs:
    1. Checkout code
    2. Set up JDK 21
    3. Set up Node.js 20
    4. Cache Maven and npm dependencies
    5. Run backend tests (unit and integration with TestContainers)
    6. Run frontend tests (unit and linting)
    7. Build Docker images for backend and frontend
    8. Push images to ECR
    9. (Optional) Deploy to staging ECS
  - Configure AWS credentials via GitHub Actions secrets
  - Set up environment variables for different stages
  - Add notifications (Slack/email) for failures

### Task 12: Monitoring and Observability Setup
- **Objective**: Configure error tracking (Sentry) and APM (Datadog) for backend and frontend
- **Files to create**:
  - `backend/src/main/java/com/izzy/learning/config/SentryConfig.java`
  - `backend/src/main/java/com/izzy/learning/config/DatadogConfig.java`
  - `frontend/student/sentry.client.config.js`
  - `frontend/student/datadog.client.config.js`
  - Similar files for lecturer frontend
- **Technologies needed**: Sentry SDK, Datadog APM agent
- **Dependencies**: 
  - Task 6-10 (applications exist to instrument)
  - Task 2 (AWS account for potential Datadog integration, though Datadog is separate service)
- **Estimated effort**: 3 hours
  - Configure Sentry backend SDK with DSN from environment variable
  - Configure Sentry frontend SDK for Next.js applications
  - Set up Datadog APM agent configuration (if using Datadog agent)
  - Alternatively, configure Micrometer with Datadog registry for backend metrics
  - Set up basic instrumentation for HTTP requests, DB calls, and external APIs
  - Create test endpoints to verify error tracking

### Task 13: Deploy Skeleton Application to Staging ECS
- **Objective**: Deploy a basic "Hello World" Spring Boot application to AWS ECS (Fargate) in staging environment
- **Files to create**:
  - `infra/terraform/ecs.tf` (ECS cluster, task definition, service)
  - `infra/terraform/alb.tf` (Application Load Balancer, target group, listener)
  - `infra/terraform/route53.tf` (Route 53 records pointing to ALB)
  - `infra/terraform/outputs.tf` (update with ALB DNS name)
- **Technologies needed**: Terraform, AWS ECS, ECR, ALB, Route 53
- **Dependencies**:
  - Task 5 (VPC, subnets, security groups exist)
  - Task 5 (ECR repositories exist)
  - Task 6-7 (backend application built and pushed to ECR via CI/CD or manually)
- **Estimated effort**: 6 hours
  - Create ECS cluster in private subnets
  - Define task definition for backend container (with resource allocations)
  - Create ECS service with desired count = 1
  - Configure Application Load Balancer:
    - Internet-facing ALB in public subnets
    - Target group pointing to ECS service
    - HTTP listener (to be upgraded to HTTPS later)
  - Create Route 53 alias record pointing to ALB (or use Cloudflare CNAME)
  - Configure task definition to pull image from ECR
  - Set up service discovery and health check configuration
  - Deploy using Terraform and verify service is running

### Task 14: Health Check Verification
- **Objective**: Verify that the deployed application responds to health checks and basic endpoints
- **Files to create**: None (verification task)
- **Technologies needed**: curl, HTTP client
- **Dependencies**: 
  - Task 13 (application deployed to staging)
  - Task 6 (actuator dependency in Spring Boot)
- **Estimated effort**: 2 hours
  - Verify ECS service is healthy and passing health checks
  - Test `/actuator/health` endpoint returns UP status
  - Test basic endpoint (e.g., `/hello` if created) returns expected response
  - Verify Docker Compose local setup still works
  - Confirm team members can clone repo and run locally within 15 minutes

## Dependencies Summary

```
Task 1 (Repo Init)
    ↓
Task 2 (AWS Account) → Task 3 (DNS) → Task 4 (Terraform Backend)
    ↓                             ↓
Task 6 (Backend Init)        Task 5 (Infra Provisioning)
    ↓                             ↓
Task 7 (Backend Deps)        Task 13 (ECS Deployment) ← Task 11 (CI/CD)
    ↓                             ↑
Task 8 (Docker Compose)      Task 12 (Monitoring) ←
    ↓                             ↑
Task 9 (Frontend Init)       Task 14 (Health Check)
    ↓
Task 10 (Frontend Tooling)
    ↓
Task 11 (CI/CD Pipeline)
```

## Acceptance Criteria Verification

Each task should contribute to meeting the overall Phase 0 acceptance criteria:
1. ✅ Spring Boot application runs locally with `mvn spring-boot:run` (Tasks 6,7,8)
2. ✅ Docker Compose brings up PostgreSQL + Redis + API successfully (Task 8)
3. ✅ GitHub Actions builds and pushes Docker image to ECR (Task 11)
4. ✅ ECS task deployed to staging accepts HTTP requests (Tasks 11,13)
5. ✅ All infrastructure (VPC, RDS, ALB, S3) provisioned via Terraform (Tasks 4,5)
6. ✅ Team members can clone repository and run locally within 15 minutes (Tasks 1,8,9,10)
7. ✅ Deliverable: Monorepo live, CI/CD pipeline green, staging environment accessible (All tasks)

## Estimated Total Effort: 49 hours (approximately 6.125 person-weeks for a single developer)
*With a team of 2-3 people working in parallel where dependencies allow, this fits within the 2-week (80-100 hours) allocation.*

## Risks and Mitigations

1. **Infrastructure complexity**: Mitigated by using Terraform modules and incremental provisioning
2. **Toolchain setup**: Addressed through standardized configuration files and documentation
3. **AWS service limits**: Check limits early and request increases if needed
4. **Network configuration issues**: Validate VPC and security group settings before deploying services
5. **Credential management**: Use AWS IAM roles and GitHub Secrets properly from the start
