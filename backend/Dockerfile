# Build stage
FROM maven:3.9.9-eclipse-temurin-26 AS build
WORKDIR /app

# Copy Maven configuration and download dependencies
COPY pom.xml .
COPY src ./src
RUN mvn dependency:go-offline -B

# Package the application
RUN mvn clean package -DskipTests

# Runtime stage
FROM eclipse-temurin:26-jre
WORKDIR /app

# Copy the built jar from the build stage
COPY --from=build /app/target/*.jar app.jar

# Expose the port the app runs on
EXPOSE 8080

# Healthcheck using Spring Boot Actuator
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8080/actuator/health || exit 1

# Run the application
ENTRYPOINT ["java","-jar","/app/app.jar"]