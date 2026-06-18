# E-Learning Platform Technology Stack

## Overview

The e-learning platform leverages a modern, scalable technology stack chosen for performance, developer experience, and ecosystem maturity. The stack is divided into backend, frontend, infrastructure, and DevOps tools.

## Backend Technologies

### Core Framework
- **Language**: Java 21 (LTS)
- **Framework**: Spring Boot 3.x
- **Build Tool**: Maven
- **Java Version**: 21 (Leveraging latest features like virtual threads, records, pattern matching)

### Data Persistence
- **Primary Database**: PostgreSQL 15+ (Amazon RDS)
- **ORM**: Spring Data JPA with Hibernate
- **Migration Tool**: Flyway (version-controlled SQL migrations)
- **Caching**: Redis 7+ (Amazon ElastiCache)
- **Search Engine**: Typesense (typo-tolerant, fast search)

### APIs & Integration
- **REST API**: Spring MVC with Jackson for JSON serialization
- **Authentication**: JWT (RS256 signing) with Spring Security
- **Authorization**: Role-based access control (RBAC)
- **Third-party Integrations**:
  - Stripe Java SDK (payments, subscriptions, Connect)
  - AWS Java SDK (S3, SES, Transcribe)
  - Resend API (email service)
  - Socket.io (real-time communication)
  - Daily.co API (live video classes)
  - FFmpeg (media processing)
  - LibreOffice (document conversion)
  - Puppeteer (certificate generation)

### Security & Quality
- **Password Hashing**: BCrypt (cost factor 12)
- **Input Validation**: Jakarta Validation (Bean Validation 3.0)
- **Security Framework**: Spring Security
- **Secrets Management**: AWS Secrets Manager / Parameter Store
- **API Documentation**: SpringDoc OpenAPI (Swagger UI)
- **Logging**: SLF4J with Logback
- **Testing**: JUnit 5, Mockito, TestContainers, AssertJ

### Performance & Scalability
- **Async Processing**: Spring @Async + ThreadPoolTaskExecutor
- **Message Queuing**: BullMQ with Redis (for media processing jobs)
- **HTTP Client**: Spring WebClient (reactive) or RestTemplate
- **Connection Pooling**: HikariCP (database), Lettuce (Redis)
- **Caching Annotations**: @Cacheable, @CachePut, @CacheEvict
- **Circuit Breaker**: Resilience4j (for external service calls)
- **Rate Limiting**: Bucket4j or Spring Cloud Gateway

## Frontend Technologies

### Core Framework
- **Language**: TypeScript 5.x
- **Framework**: Next.js 13+ (App Router)
- **React Version**: 18+
- **Build Tool**: SWC (via Next.js) / webpack
- **Package Manager**: npm or yarn

### UI & Styling
- **CSS Framework**: Tailwind CSS
- **Component Libraries**: 
  - Headless UI (accessible primitives)
  - Heroicons (icon set)
- **Styling Approach**: Utility-first with custom CSS layers
- **Dark Mode**: CSS variables with Tailwind dark mode support
- **Responsive Design**: Mobile-first approach with breakpoint system

### State Management & Data Fetching
- **State Management**: React Context + useReducer / Zustand
- **Data Fetching**: 
  - React Query / TanStack Query (server state)
  - SWR (alternative for simple caching)
  - Custom hooks for API interactions
- **Form Handling**: 
  - React Hook Form (performance-focused)
  - Zod + React Hook Form (validation)
  - Formik + Yup (alternative)
- **Authentication**: JWT handling with httpOnly cookies or localStorage + refresh token rotation

### Media & Rich Content
- **Video Player**: 
  - Plyr.js (HTML5 video/audio wrapper)
  - HLS.js (HTTP Live Streaming support)
  - Custom controls with React
- **Document Viewer**: 
  - react-pdf (PDF.js wrapper)
  - Custom annotation layer
- **Audio Player**: 
  - Custom waveform visualization (using Web Audio API)
  - Speed controls and position tracking
- **Rich Text Editing**: 
  - TipTap (wrapper around ProseMirror)
  - Custom extensions for mentions, hashtags, etc.
- **File Uploads**: 
  - react-dropzone (drag-and-drop interface)
  - Resumable.js (chunked, resumable uploads)
  - Progress indicators and retry mechanisms

### Real-time Features
- **WebSocket Library**: Socket.io Client
- **Use Cases**: 
  - Real-time notifications
  - Live chat in forums
  - Live class interactions (hand raise, polls)
  - Presence indicators
  - Collaborative features (future)

### Accessibility & Internationalization
- **Accessibility**: WCAG 2.1 AA compliance
- **ARIA Attributes**: Proper use throughout components
- **Keyboard Navigation**: Full keyboard operability
- **Screen Reader Support**: Semantic HTML and live regions
- **Internationalization**: 
  - next-i18next or similar
  - JSON-based translation files
  - RTL language support (Arabic, Hebrew)

## Infrastructure & DevOps

### Cloud Provider
- **Primary**: Amazon Web Services (AWS)
- **Services Used**:
  - Compute: ECS (Elastic Container Service) with Fargate
  - Database: RDS PostgreSQL
  - Caching: ElastiCache Redis
  - Storage: S3 (Simple Storage Service)
  - CDN: CloudFront
  - DNS: Route 53
  - Load Balancing: Application Load Balancer (ALB)
  - Notification: SNS (Simple Notification Service)
  - Queuing: SQS (Simple Queue Service) - alternative to BullMQ
  - Email: SES (Simple Email Service) - backup to Resend
  - Monitoring: CloudWatch, X-Ray
  - Security: WAF, Shield, GuardDuty
  - Secrets: Secrets Manager, Parameter Store
  - CI/CD: CodeBuild, CodePipeline (alternative to GitHub Actions)

### Containerization & Orchestration
- **Container Runtime**: Docker
- **Orchestration**: AWS ECS (Elastic Container Service)
- **Alternative Considered**: Kubernetes (EKS) - for more complex orchestration needs
- **Image Registry**: ECR (Elastic Container Registry)
- **Base Images**: 
  - Java: eclipse-temurin:21-jre
  - Node.js: node:20-alpine
  - Python: python:3.11-slim

### Infrastructure as Code
- **Tool**: Terraform 1.5+
- **State Management**: Terraform Cloud or S3 backend with DynamoDB locking
- **Modules**: Reusable modules for VPC, databases, networking, etc.
- **Workspaces**: Separate workspaces for dev, staging, prod
- **Variables**: environment-specific variable files (.tfvars)

### CI/CD Pipeline
- **CI Platform**: GitHub Actions (primary)
- **Alternative**: AWS CodePipeline/CodeBuild
- **Pipeline Stages**:
  1. Code Checkout
  2. Dependency Installation
  3. Static Analysis (ESLint, Checkstyle, SpotBugs)
  4. Unit Testing
  5. Integration Testing (TestContainers)
  6. Security Scanning (OWASP ZAP, Snyk)
  7. Docker Build
  8. Image Push to ECR
  9. Deployment to Staging (auto)
  10. Smoke Tests
  11. Manual Approval for Production
  12. Deployment to Production
  13. Post-deployment Validation

### Testing & Quality Assurance
- **Unit Testing**: 
  - Backend: JUnit 5, Mockito
  - Frontend: Jest + React Testing Library
  - Media Worker: PyTest
- **Integration Testing**: 
  - Backend: TestContainers (PostgreSQL, Redis)
  - Frontend: Cypress or Playwright (E2E)
  - API: RestAssured or Spring MockMvc
- **End-to-End Testing**: Cypress Playwright
- **Performance Testing**: 
  - Backend: k6 or Gatling
  - Frontend: Lighthouse CI
  - Load Testing: k6 cloud or AWS Load Testing
- **Security Testing**: 
  - Static Analysis: SonarQube, Checkmarx
  - Dynamic Analysis: OWASP ZAP, Burp Suite Suite
  - Dependency Scanning: Snyk, Dependabot
- **Code Quality**: 
  - Linting: ESLint (JS/TS), Checkstyle (Java)
  - Formatting: Prettier (JS/TS), google-java-format (Java)
  - Type Checking: TypeScript (frontend), ErrorProne (Java)

### Monitoring & Observability
- **Logging**: 
  - Backend: Logback with structured logging (JSON)
  - Frontend: Console logging + external services
  - Centralization: CloudWatch Logs or ELK stack
- **Metrics**: 
  - Backend: Micrometer with Prometheus/Grafana
  - Frontend: Custom metrics + Web Vitals
  - Infrastructure: CloudWatch Metrics
- **Tracing**: 
  - Distributed Tracing: AWS X-Ray or OpenTelemetry
  - Span instrumentation for HTTP requests, DB calls, external APIs
- **Error Tracking**: 
  - Backend: Sentry
  - Frontend: Sentry Browser
  - Alerting: PagerDuty, Opsgenie, or Slack integrations
- **Health Checks**: 
  - Liveness/Readiness probes for ECS
  - API health endpoints (/actuator/health)
  - Synthetic monitoring (Canary checks)

### Development Tools
- **IDEs**: 
  - Backend: IntelliJ IDEA Ultimate or VS Code with Java extensions
  - Frontend: VS Code with ESLint, Prettier, TypeScript plugins
- **Version Control**: Git (GitHub)
- **Git Hooks**: Husky + lint-staged for pre-commit checks
- **API Testing**: Postman or Insomnia
- **Database Tools**: DBeaver, DataGrip, or psql
- **API Documentation**: Swagger UI (SpringDoc OpenAPI)
- **Documentation**: Markdown + MkDocs or Docusaurus
- **Project Management**: Jira Linear or GitHub Projects
- **Communication**: Slack or Microsoft Teams

## Third-Party Services

### Essential Services
- **Domain Registration**: Route 53 or external registrar (Namecheap, GoDaddy)
- **SSL Certificates**: AWS Certificate Manager (ACM) - free
- **Email Service**: Primary: Resend, Backup: AWS SES
- **Payment Processing**: Stripe (including Connect for payouts)
- **Video Transcoding**: Custom FFmpeg workers (alternative: AWS Elastic Transcoder or Zencoder)
- **Document Conversion**: LibreOffice headless (alternative: Aspose or commercial APIs)
- **Audio Processing**: FFmpeg + custom scripts
- **Search**: Typesense (self-managed) or Algolia/Swiftype (managed)
- **Error Monitoring**: Sentry
- **Performance Monitoring**: Datadog or New Relic
- **Logging Aggregation**: Datadog Logs or ELK stack
- **Feature Flags**: LaunchDarkly or Unleash (for gradual rollouts)

### Optional/Enhancement Services
- **Analytics**: Google Analytics or Plausible (privacy-focused)
- **Heatmaps**: Hotjar or FullStory
- **A/B Testing**: Optimizely or Google Optimize
- **CDN**: CloudFront (AWS) - already included
- **DNS**: Route 53 (AWS) - already included
- **DDOS Protection**: AWS Shield Standard/Advanced
- **WAF**: AWS WAF for OWASP Top 10 protection
- **Backup**: AWS Backup service or custom snapshots
- **Disaster Recovery**: Cross-region replication setup

## Development Environment

### Local Development
- **Backend**: 
  - JDK 21 installed locally
  - IDE with Lombok plugin
  - PostgreSQL and Redis via Docker Compose
  - LocalStack for AWS service mocking (optional)
- **Frontend**: 
  - Node.js 20+ LTS
  - Yarn or npm
  - Docker Compose for backend services
- **Media Worker**: 
  - Python 3.11+
  - FFmpeg installed locally
  - LibreOffice for document conversion
- **Shared**: 
  - Docker Compose orchestrates all services
  - Pre-commit hooks for code quality
  - VS Code devcontainer option (for standardized environment)

### Environment Variables
- **Backend**: 
  - SPRING_PROFILES_ACTIVE (dev, staging, prod)
  - DATABASE_URL (JDBC connection string)
  - REDIS_HOST/PORT
  - AWS_ACCESS_KEY_ID/SECRET_ACCESS_KEY
  - STRIPE_SECRET_KEY
  - RESEND_API_KEY
  - JWT_SECRET_KEY
  - S3_BUCKET_NAMES
  - EMAIL_FROM_ADDRESS
- **Frontend**: 
  - NEXT_PUBLIC_API_URL
  - NEXT_PUBLIC_SOCKET_IO_URL
  - NEXT_PUBLIC_STRIPE_PUBLIC_KEY
  - NEXT_PUBLIC_GOOGLE_ANALYTICS_ID
  - NEXT_PUBLIC_SENTRY_DSN
- **Infrastructure**: 
  - AWS_PROFILE / AWS_DEFAULT_REGION
  - TF_VAR_* variables for Terraform

## Compliance & Standards

### Security Standards
- **OWASP Top 10**: Protection against all top vulnerabilities
- **GDPR**: Data privacy controls, right to erasure, consent management
- **SOC 2 Type II**: Achievable with proper controls and monitoring
- **ISO 27001**: Framework for information security management
- **PCI DSS**: For payment processing (handled by Stripe)

### Accessibility Standards
- **WCAG 2.1 AA**: Web Content Accessibility Guidelines
- **Section 508**: US federal accessibility requirements
- **EN 301 549**: European accessibility standard

### Data Standards
- **SCORM**: For e-learning content packaging (future enhancement)
- **xAPI/Tin Can**: For learning experience tracking (future)
- **LTI**: Learning Tools Interoperability (for LLM integration)
- **Caliper Analytics**: For learning analytics data exchange

## Rationale for Technology Choices

### Java 21 & Spring Boot 3.x
- **Maturity**: Enterprise-grade with decades of proven reliability
- **Performance**: Significant improvements in Java 21 (virtual threads, generational ZGC)
- **Ecosystem**: Vast library ecosystem and mature tooling
- **Developer Experience**: Excellent IDE support and debugging capabilities
- **Long-term Support**: Java 21 is LTS with years of security updates
- **Cloud Native**: Spring Boot 3.x optimized for containerized deployments

### PostgreSQL
- **Reliability**: ACID compliance and proven track record
- **Features**: Advanced JSONB support, full-text search, GIS capabilities
- **Extensions**: Rich ecosystem of extensions (PostGIS, TimescaleDB, etc.)
- **Managed Service**: Excellent RDS integration with automated backups
- **Scalability**: Read replicas and partitioning for large datasets
- **Open Source**: No licensing costs with strong community support

### React & Next.js
- **Popularity**: Widely adopted with large talent pool
- **Performance**: Excellent rendering performance with concurrent mode
- **SEO**: Server-side rendering for better search engine indexing
- **Developer Experience**: Fast refresh, excellent debugging tools
- **Ecosystem**: Rich component library and tooling ecosystem
- **Future-Proof**: Strong backing from Meta and Vercel
- **App Router**: Improved data fetching and layout capabilities

### AWS Infrastructure
- **Maturity**: Most mature cloud provider with extensive service catalog
- **Integration**: Seamless integration between services
- **Reliability**: Industry-leading uptime and SLA guarantees
- **Security**: Comprehensive security features and compliance certifications
- **Scalability**: Ability to scale from MVP to enterprise workloads
- **Managed Services**: Reduces operational overhead (RDS, ElastiCache, etc.)
- **Global Reach**: Worldwide edge locations for low latency

### Technology Avoidance Justification
- **Microservices**: Chose modular monolith over distributed microservices for simplicity in early stages
- **Serverless**: Avoided Lambda for backend due to cold start limitations and debugging complexity
- **GraphQL**: REST chosen for simplicity and better caching characteristics
- **NoSQL**: PostgreSQL chosen for ACID transactions and relational data integrity
- **Monolithic Frontend**: Separate student/lecturer portals for clear separation of concerns
- **Proprietary Tech**: Favored open-source solutions to avoid vendor lock-in