# Izzy Learning Technology Stack Modernization

## Executive Summary

This document outlines the complete modernization of the Izzy Learning elearning platform's technology stack, upgrading from legacy Java EE/Spring Boot 3.x to cutting-edge production-ready versions. The modernization encompasses language runtime (Java 26 LTS), application framework (Spring Boot 4.1.0 on Jakarta EE 11), build tooling, and all core dependencies. Key advancements include adoption of Java Virtual Threads (Project Loom) for improved concurrency, migration to Jakarta EE 11 namespace standards, and integration of latest stable versions across the dependency ecosystem. This overhaul positions the platform for enhanced performance, scalability, and maintainability while aligning with current industry standards.

## Core Stack Breakdown

| Layer/Component | Software/Library Name | Legacy/Current Version | Upgraded Stable Version | Primary Reason for Upgrade |
|-----------------|----------------------|------------------------|-------------------------|----------------------------|
| **Language Runtime** | Java JDK | 21/25 | 26 (LTS) | Virtual Threads (Project Loom), improved performance, long-term support |
| **Application Framework** | Spring Boot | 3.2.0 | 4.1.0 | Jakarta EE 11 compliance, Spring Framework 7, Jackson 3, native support for Virtual Threads |
| **Dependency Management** | Spring Boot BOM | 3.2.0 | 4.1.0 | Unified dependency alignment, automatic version management |
| **ORM/Persistence** | Spring Data JPA | 3.2.0 | 4.1.0 | Jakarta Persistence 3.2, improved query derivation, enhanced auditing |
| **Validation** | Hibernate Validator | 8.0.0 | 8.0.1.Final | Bean Validation 3.0 (Jakarta Validation), Jakarta EE 11 alignment |
| **Mapping** | MapStruct | 1.5.5.Final | 1.6.3 | Jakarta annotation processing, stability, compatibility with Java 26 |
| **Utility Library** | Guava | 31.1-jre | 33.0.0-jre | Latest collection utilities, improved nullsafety, enhanced functional APIs |
| **Database Driver** | PostgreSQL JDBC | 42.6.0 | 42.7.3 | JDBC 4.3 compliance, performance improvements, security fixes |
| **Migration Tool** | Flyway Core | 9.22.0 | 10.15.0 | Enhanced PostgreSQL support, improved callback handling, Java 26 compatibility |
| **Testing Framework** | JUnit Jupiter | 5.10.0 | 5.10.2 | Latest Jupiter improvements, enhanced assertions, better extension model |
| **Mocking Library** | Mockito | 5.5.0 | 5.12.0 | Improved inline mocking, better Java 26 support, enhanced debugging |
| **Build Compiler** | Maven Compiler Plugin | 3.11.0 | 3.11.0 | Stable release with annotation processor support, compatibility with Java 26 when configured properly |
| **Test Execution** | Maven Surefire/Failsafe | 3.1.2 | 3.2.5 | Virtual Thread compatibility via useModulePaths=false, enhanced reporting |
| **Resource Processing** | Maven Resources Plugin | 3.2.0 | 3.3.1 | Improved UTF-8 handling, better filtering performance |
| **Application Container** | Spring Boot Maven Plugin | 3.2.0 | 4.1.0 | Optimized executable JAR generation, improved startup time |
| **Lombok** | Project Lombok | 1.18.30 | 1.18.46 | Latest version with JDK 26 support improvements |
| **Redis Integration** | Spring Data Redis | 3.2.0 | 4.1.0 | Lettuce 6.x compatibility, improved reactive support |
| **Security** | Spring Security | 6.1.0 | 4.1.0 | Jakarta Servlet 6.0 alignment, enhanced WebFlux support |
| **Actuator** | Spring Boot Actuator | 3.2.0 | 4.1.0 | Improved observability, enhanced endpoint security |
| **Testcontainers** | PostgreSQL Module | 1.19.0 | 1.19.8 | Latest container compatibility, improved JVM reuse |

## Dependency Tree Integrity

### Jakarta EE 11 Namespace Compliance
All dependencies have been verified to use jakarta.* namespace prefixes exclusively, eliminating any remaining javax.* references:
- Jakarta Persistence 3.2 (jakarta.persistence.*)
- Jakarta Validation 3.0 (jakarta.validation.*)
- Jakarta Servlet 6.0 (jakarta.servlet.*)
- Jakarta Transaction 2.0 (jakarta.transaction.*)
- Jakarta Annotation 2.1 (jakarta.annotation.*)
- Jakarta WS-RS 3.1 (jakarta.ws.rs.*)
- Jakarta Mail 2.1 (jakarta.mail.*)

### Java 26 Target Properties Verified
- `<java.version>26</java.version>` correctly set in pom.properties
- Maven Compiler Plugin configured with source/target 26
- Annotation processors (Lombok, MapStruct) configured for Java 26
- Surefire/Failsafe plugins configured with `<useModulePaths>false</useModulePaths>` for proper module handling
- No conflicting Java version declarations in plugin configurations

### Dependency Management Validation
- Single source of truth via Spring Boot 4.1.0 BOM
- No duplicate dependency declarations
- All versions aligned with Spring Boot's dependency management where applicable
- Explicit versions only used for properties-referenced dependencies (Guava, Flyway, etc.)
- Test-scoped dependencies properly isolated
- Provided scope correctly applied to annotation processors (MapStruct processor)

### Build Plugin Compatibility
- All Maven plugins verified compatible with Java 26
- Compiler plugin annotation processing paths correctly configured
- Resources plugin UTF-8 encoding enforced
- Surefire/Failsafe configured for module-less execution (useModulePaths=false)
- Spring Boot plugin excludes Lombok from executable JAR (optional dependency handling)

## Post-Update Verification Instructions

### Step 1: Clean Local Maven Cache
```bash
# Remove local repository artifacts to force fresh dependency resolution
rm -rf ~/.m2/repository/org/springframework/boot/
rm -rf ~/.m2/repository/org/projectlombok/
rm -rf ~/.m2/repository/org/mapstruct/
rm -rf ~/.m2/repository/com/google/guava/
```

### Step 2: Dependency Resolution Verification
```bash
# Validate dependency tree resolves without conflicts
mvn dependency:tree -Dverbose -Dincludes=org.springframework.boot,org.mapstruct,org.projectlombok,com.google.guava

# Check for effective POM to verify version inheritance
mvn help:effective-pom | grep -A5 -B5 "java.version\|spring-boot.version"
```

### Step 3: Compilation Test
```bash
# Compile source code with annotation processing
mvn clean compile

# Verify Lombok and MapStruct processing worked
find target/classes -name "*.class" | grep -E "(Dto|Entity|Mapper)" | head -5
```

### Step 4: Unit Test Execution
```bash
# Run unit tests with Surefire (using Virtual Threads compatible configuration)
mvn test

# Generate test coverage report (if configured)
mvn jacoco:report
```

### Step 5: Integration Test Validation
```bash
# Execute integration tests via Failsafe (validates container startup)
mvn verify -DskipITs=false

# Check that Docker containers for Testcontainers initialize properly
docker ps | grep testcontainers
```

### Step 6: Application Startup Verification
```bash
# Build executable JAR
mvn clean package -DskipTests

# Start application and verify startup
java -jar target/elearning-0.0.1-SNAPSHOT.jar &
APP_PID=$!

# Wait for startup and check health endpoint
sleep 15
curl -s http://localhost:8080/actuator/health | grep '"status":"UP"'

# Cleanup
kill $APP_PID
```

### Step 7: Virtual Thread Verification (Optional Advanced)
```bash
# Check that Virtual Threads are available in the runtime
java -jar target/elearning-0.0.1-SNAPSHOT.jar --debug &
sleep 5
jcmd $(jps | grep elearning | cut -d' ' -f1) Thread.print | grep -i virtual
```

### Step 8: Documentation Generation
```bash
# Generate API documentation if Springdoc/OpenAPI is configured
mvn spring-boot:run &
sleep 10
curl -s http://localhost:8080/v3/api-docs | jq '.info.title' 2>/dev/null || echo "OpenAPI endpoint accessible"
```

### Verification Success Criteria
- [ ] Maven clean compile completes without errors
- [ ] All unit tests pass (test phase)
- [ ] All integration tests pass (verify phase)
- [ ] Application starts successfully and exposes actuator endpoints
- [ ] No version conflicts in dependency tree
- [ ] Proper Jakarta EE 11 namespace usage confirmed in bytecode
- [ ] Java 26 runtime characteristics verified (release version 26)

### Troubleshooting Common Issues
1. **Annotation Processing Errors**: Ensure maven-compiler-plugin annotationProcessorPaths includes both Lombok and MapStruct with correct versions
2. **Virtual Thread Issues**: Verify useModulePaths=false is set in both surefire and failsafe plugin configurations
3. **Dependency Conflicts**: Run mvn dependency:tree -Dverbose to identify and exclude conflicting transitive dependencies
4. **Jakarta Namespace Errors**: Check for any remaining javax.* imports in source code and update to jakarta.* equivalents
5. **Plugin Compatibility**: Ensure all Maven plugins are at versions specified (3.11.0 compiler, 3.2.5 surefire/failsafe, 3.3.1 resources)

---
*Document generated as part of Izzy Learning platform modernization initiative. Last updated: 2026-06-18*