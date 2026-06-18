# E-Learning Platform Monorepo Structure

The platform uses a monorepo structure to manage all applications, services, and shared code in a single repository. This approach simplifies dependency management, enables atomic commits across services, and facilitates code sharing.

## Root Directory Structure

```
/e-learning-platform
├── /apps                           # All deployable applications
│   ├── /api-backend                # Spring Boot backend API
│   ├── /web-student                # Next.js student portal
│   ├── /portal-lecturer            # Next.js lecturer portal
│   └── /media-worker               # Python-based media processing worker
├── /shared                         # Shared code and libraries
│   ├── /types                      # Shared TypeScript types/interfaces
│   ├── /utils                      # Shared utility functions
│   ├── /components                 # Shared React components
│   └── /styles                     # Shared CSS/styles
├── /infra                          # Infrastructure as Code
│   ├── /terraform                  # Terraform modules and configurations
│   ├── /kubernetes                 # Kubernetes manifests (if used)
│   └── /scripts                    # Deployment and utility scripts
├── /docs                           # Documentation
│   ├── /architecture               # Architecture diagrams and docs
│   ├── /api                        # API specifications
│   └── /guides                     # User and developer guides
├── /tests                          # Shared test utilities and configurations
│   ├── /integration                # Integration test setup
│   ├── /e2e                        # End-to-end test configurations
│   └── /performance                # Performance test scripts
├── /scripts                        # Development and CI/CD scripts
├── .github                         # GitHub Actions workflows
├── .gitignore                      # Git ignore rules
├── README.md                       # Project overview
├── package.json                    # Root package.json (for shared frontend deps)
├── pom.xml                         # Root Maven pom (for dependency management)
└── CLAUDE.md                       # Claude Code configuration and rules
```

## Detailed Application Structure

### 1. Backend API (`/apps/api-backend`)
```
api-backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── elearning/
│   │   │           ├── config/             # Spring configuration classes
│   │   │           ├── controller/         # REST controllers
│   │   │           ├── dto/                # Data Transfer Objects
│   │   │           ├── entity/             # JPA entities
│   │   │           ├── exception/          # Custom exceptions
│   │   │           ├── repository/         # Spring Data JPA repositories
│   │   │           ├── service/            # Business logic services
│   │   │           └── util/               # Utility classes
│   │   └── resources/
│   │       ├── application.yml             # Spring Boot configuration
│   │       ├── application-{profile}.yml   # Profile-specific configs
│   │       ├── static/                     # Static resources
│   │       └── templates/                  # Email templates
│   └── test/
│       ├── java/                           # Unit and integration tests
│       └── resources/                      # Test resources
├── pom.xml                                 # Maven configuration
├── Dockerfile                              # Container definition
└── .gitignore
```

### 2. Student Portal (`/apps/web-student`)
```
web-student/
├── public/                                 # Static assets
├── src/
│   ├── components/                         # React components
│   │   ├── layout/                         # Layout components (header, footer)
│   │   ├── course/                         # Course-related components
│   │   ├── assessment/                     # Quiz and flashcard components
│   │   ├── communication/                  # Forum and messaging components
│   │   ├── gamification/                   # XP, badges, leaderboard components
│   │   ├── media/                          # Video/audio player components
│   │   └── ui/                             # Reusable UI components (buttons, inputs, modals)
│   ├── pages/                              # Next.js pages (routes)
│   │   ├── api/                            # API routes (if any)
│   │   ├── auth/                           # Authentication pages
│   │   ├── courses/                        # Course browsing and detail pages
│   │   ├── dashboard/                      # Student dashboard
│   │   ├── library/                        # Course library and search
│   │   ├── payments/                       # Billing and subscription pages
│   │   └── profile/                        # User profile and settings
│   ├── styles/                             # CSS and styling
│   │   ├── globals.css                     # Global styles
│   │   └── modules/                        # Component-specific styles
│   ├── lib/                                # Utility functions and helpers
│   │   ├── api/                            # API service clients
│   │   ├── auth/                           # Authentication helpers
│   │   └── utils/                          # General utilities
│   ├── context/                            # React Context providers
│   ├── hooks/                              # Custom React hooks
│   ├── types/                              # TypeScript type definitions
│   └── app/
│       ├── layout.tsx                      # Root layout
│       └── page.tsx                        # Home page
├── next.config.js                          # Next.js configuration
├── tailwind.config.js                      # Tailwind CSS configuration
├── package.json                            # Node.js dependencies
├── tsconfig.json                           # TypeScript configuration
└── .gitignore
```

### 3. Lecturer Portal (`/apps/portal-lecturer`)
```
portal-lecturer/
├── public/                                 # Static assets
├── src/
│   ├── components/                         # React components
│   │   ├── layout/                         # Layout components
│   │   ├── course-builder/                 # Course creation wizard components
│   │   ├── dashboard/                      # Lecturer dashboard components
│   │   ├── analytics/                      # Analytics and reporting components
│   │   ├── communication/                  # Forum management components
│   │   ├── settings/                       # Account and payout settings
│   │   └── ui/                             # Reusable UI components
│   ├── pages/                              # Next.js pages (routes)
│   │   ├── api/                            # API routes (if any)
│   │   ├── auth/                           # Authentication pages
│   │   ├── builder/                        # Course creation wizard steps
│   │   ├── courses/                        # Course management pages
│   │   ├── dashboard/                      # Lecturer dashboard
│   │   ├── earnings/                       # Revenue and payout tracking
│   │   ├── media/                          # Media library and upload
│   │   └── profile/                        # Lecturer profile and settings
│   ├── styles/                             # CSS and styling
│   ├── lib/                                # Utility functions and helpers
│   │   ├── api/                            # API service clients
│   │   ├── auth/                           # Authentication helpers
│   │   └── utils/                          # General utilities
│   ├── context/                            # React Context providers
│   ├── hooks/                              # Custom React hooks
│   ├── types/                              # TypeScript type definitions
│   └── app/
│       ├── layout.tsx                      # Root layout
│       └── page.tsx                        # Home page
├── next.config.js                          # Next.js configuration
├── tailwind.config.js                      # Tailwind CSS configuration
├── package.json                            # Node.js dependencies
├── tsconfig.json                           # TypeScript configuration
└── .gitignore
```

### 4. Media Worker (`/apps/media-worker`)
```
media-worker/
├── src/
│   ├── main/
│   │   ├── python/
│   │   │   ├── workers/                    # Celery/RQ workers for processing
│   │   │   │   ├── video_transcoder.py     # FFmpeg-based video transcoding
│   │   │   │   ├── document_processor.py   # LibreOffice/LibreOffice conversion
│   │   │   │   └── audio_normalizer.py     # Audio normalization and waveform generation
│   │   │   ├── utils/                      # Utility functions (S3, DB, Redis)
│   │   │   ├── config/                     # Configuration management
│   │   │   └── main.py                     # Worker entry point
│   │   └── resources/
│   │       ├── ffmpeg/                     # FFmpeg presets and configurations
│   │       └── templates/                  # Certificate and document templates
│   └── test/
│       └── python/                         # Unit tests for workers
├── requirements.txt                        # Python dependencies
├── Dockerfile                              # Container definition
├── celeryconfig.py                         # Celery configuration (if used)
└── .gitignore
```

### 5. Infrastructure (`/infra`)
```
infra/
├── terraform/
│   ├── modules/                            # Reusable Terraform modules
│   │   ├── vpc/                            # VPC networking module
│   │   ├── rds/                            # RDS database module
│   │   ├── elasticache/                    # Redis cluster module
│   │   ├── s3/                             # S3 bucket module
│   │   ├── ecs/                            # ECS service module
│   │   ├── alb/                            # Application Load Balancer module
│   │   └── cloudfront/                     # CloudFront distribution module
│   ├── environments/                       # Environment-specific configurations
│   │   ├── dev/                            # Development environment
│   │   ├── staging/                        # Staging environment
│   │   └── prod/                           # Production environment
│   ├── main.tf                             # Main Terraform configuration
│   ├── variables.tf                        # Input variables
│   ├── outputs.tf                          # Output values
│   └── terraform.tfvars                    # Variable values
├── kubernetes/                             # Kubernetes manifests (optional)
│   ├── deployments/
│   ├── services/
│   ├── ingress/
│   └── configmaps/
├── scripts/
│   ├── deploy.sh                           # Deployment script
│   ├── backup.sh                           # Backup script
│   └── migrate.sh                          # Database migration script
└── README.md                               # Infrastructure documentation
```

### 6. Shared Components
```
shared/
├── types/                                  # Shared TypeScript interfaces
│   ├── api/                                # API request/response types
│   ├── auth/                               # Authentication-related types
│   ├── course/                             # Course-related types
│   ├── user/                               # User-related types
│   └── common/                             # Commonly used types
├── utils/                                  # Shared utility functions
│   ├── formatters/                         # Data formatting utilities
│   ├── validators/                         # Input validation utilities
│   ├── helpers/                            # General helper functions
│   └── constants/                          # Application constants
├── components/                             # Shared React components
│   ├── layout/                             # Shared layout components
│   ├── forms/                              # Shared form components
│   ├── navigation/                         # Shared navigation components
│   └── ui/                                 # Shared primitive UI components
└── styles/                                 # Shared styling
    ├── base/                               # Base styles (reset, typography)
    ├── themes/                             # Light/dark theme variables
    └── modules/                            # Component-specific styles
```

## Dependency Management

### Backend Dependencies (Maven)
- Spring Boot Starter Web
- Spring Boot Starter Data JPA
- Spring Boot Starter Security
- Spring Boot Starter Validation
- PostgreSQL Driver
- Redis Starter
- JWT Library (jjwt)
- AWS SDK (S3, SES)
- Stripe Java SDK
- Typesense Client
- Lombok (for reducing boilerplate)
- MapStruct (for DTO/entity mapping)
- TestContainers (for integration testing)
- JUnit 5 and Mockito (for testing)

### Frontend Dependencies (npm/yarn)
- React 18+
- Next.js 13+ (App Router)
- TypeScript
- Tailwind CSS
- Headless UI
- Heroicons
- Formik/Yup (for form handling)
- React Dropzone
- Resumable.js
- Plyr.js + HLS.js (for video playback)
- React PDF
- Socket.io Client
- React Query/TanStack Query (for data fetching)
- Zod (for runtime validation)
- Framer Motion (for animations)
- Date-fns (for date utilities)
- Zustand or React Context (for state management)

### Media Worker Dependencies (Python)
- FFmpeg-Python
- Python-docx / LibreOffice API
- Pydub (audio processing)
- Boto3 (AWS SDK)
- Redis-py
- Psycopg2 (PostgreSQL adapter)
- Celery (task queue)
- Pydantic (data validation)

## Development Workflow

1. **Branching Strategy**: GitHub Flow with main branch as production-ready
2. **Pull Requests**: Required for all changes with automated checks
3. **Code Review**: Mandatory review by at least one team member
4. **Automated Testing**: Unit, integration, and end-to-end tests on every PR
5. **Continuous Integration**: GitHub Actions runs tests on push and PR
6. **Continuous Deployment**: Automated deployment to staging on main branch updates
7. **Manual Approval**: Production deployments require manual approval
8. **Database Migrations**: Flyway manages schema changes with versioned SQL scripts
9. **Environment Variables**: Separate configurations for dev, staging, and prod
10. **Feature Flags**: LaunchDarkly or similar for gradual rollouts

## Benefits of Monorepo Approach

1. **Atomic Changes**: Cross-service changes can be made in a single commit
2. **Shared Code**: Easy sharing of types, utilities, and components
3. **Simplified Dependency Management**: Consistent versions across services
4. **Easier Refactoring**: IDE-wide refactoring across service boundaries
5. **Unified Tooling**: Single setup for linting, formatting, and testing
6. **Better Visibility**: Clear overview of entire system in one repository
7. **Streamlined CI/CD**: Single pipeline can build, test, and deploy all services
8. **Reduced Duplication**: Less copy-paste code between services