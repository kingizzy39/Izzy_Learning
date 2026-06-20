# Task 8: Local Development Setup for PostgreSQL & Redis (Ubuntu/PRoot Compatible)

## Context
The Izzy Learning project requires PostgreSQL 15+ and Redis 7+ for local development. Due to Docker daemon unavailability in the PRoot Ubuntu environment, this plan provides native installation and configuration steps that work in PRoot (where systemd is not available as PID 1). The existing Docker files remain intact for future deployment when Docker becomes available.

## Objective
Set up PostgreSQL and Redis natively on Ubuntu for local Spring Boot development in a PRoot environment, including:
1. Install and configure PostgreSQL 15+
2. Install and configure Redis 7+
3. Create required database and user
4. Verify application connectivity
5. Provide steps to run the application successfully

## Implementation Approach

### 1. PostgreSQL Installation & Configuration

```bash
# Update package list
sudo apt update

# Install PostgreSQL 15 and contrib package
sudo apt install -y postgresql-15 postgresql-client-15

# Start PostgreSQL service using SysV init (service command)
sudo service postgresql start

# Verify PostgreSQL is running
sudo service postgresql status
# Should show: * postgresql is running

# Switch to postgres user to create database and user
sudo -i -u postgres

# Inside postgres shell:
CREATE DATABASE izzy_learning_dev;
CREATE USER dev_user WITH PASSWORD 'dev_pass';
ALTER ROLE dev_user SET client_encoding TO 'utf8';
ALTER ROLE dev_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE dev_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE izzy_learning_dev TO dev_user;
\q  # Exit postgres shell
```

**Alternative manual startup (if service command fails):**
```bash
# Start PostgreSQL manually (adjust version/path if needed)
sudo -u postgres /usr/lib/postgresql/15/bin/pg_ctl start -D /var/lib/postgresql/15/main -l /var/log/postgresql/postgresql-15-main.log

# Stop: sudo -u postgres /usr/lib/postgresql/15/bin/pg_ctl stop -D /var/lib/postgresql/15/main
```

### 2. Redis Installation & Configuration

```bash
# Install Redis server
sudo apt install -y redis-server

# Start Redis service using SysV init (service command)
sudo service redis-server start

# Verify Redis is running
sudo service redis-server status
# Should show: * redis-server is running

# Verify Redis is responding
redis-cli ping
# Should return: PONG

# Optional: Verify persistence configuration (enabled by default)
# Check /etc/redis/redis.conf for:
# save 60 1
# appendonly yes
```

**Alternative manual startup (if service command fails):**
```bash
# Start Redis manually
sudo redis-server /etc/redis/redis.conf

# Stop: redis-cli shutdown
# Or: kill the redis-server process
```

### 3. Database Creation Commands (Summary)

```bash
# Run as postgres user:
sudo -i -u postgres psql -c "CREATE DATABASE izzy_learning_dev;"
sudo -i -u postgres psql -c "CREATE USER dev_user WITH PASSWORD 'dev_pass';"
sudo -i -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE izzy_learning_dev TO dev_user;"
```

### 4. application.yml Configuration

**No changes required** if using the existing `application-dev.yml` profile. It already contains the correct configuration for local development:

```yaml
# src/main/resources/application-dev.yml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/izzy_learning_dev
    username: dev_user
    password: dev_pass
  jpa:
    hibernate:
      ddl-auto: none
    show-sql: true
  redis:
    host: localhost
    port: 6379
```

**To activate dev profile** when running:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### 5. Verification Steps

#### 5.1 Verify PostgreSQL Connection
```bash
# Test connection as dev_user
psql -h localhost -U dev_user -d izzy_learning_dev -W
# Enter password: dev_pass
# Should show: izzy_learning_dev=>
```

#### 5.2 Verify Redis Connection
```bash
redis-cli -h localhost -p 6379 ping
# Should return: PONG

# Test basic operations
redis-cli set test_key "hello world"
redis-cli get test_key
# Should return: "hello world"
```

#### 5.3 Verify Spring Boot Application Connection
```bash
# From project root
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

**Success indicators in logs:**
- Tomcat started on port 8080
- Started ElearningApplication in X.XXX seconds
- **No errors** related to:
  - Connection refused to localhost:5432
  - Unable to create JdbcEnvironment
  - Could not connect to Redis

#### 5.4 Test API Endpoints (if available)
```bash
# Example health check
curl -s http://localhost:8080/actuator/health
# Should return: {"status":"UP"}
```

### 6. Stopping/Cleaning Up Local Services

```bash
# Stop PostgreSQL
sudo service postgresql stop

# Stop Redis
sudo service redis-server stop

# To disable auto-start (if applicable in full Ubuntu, not typically needed in PRoot):
# sudo systemctl disable postgresql
# sudo systemctl disable redis-server
```

**Alternative manual stop:**
```bash
# Stop PostgreSQL manually
sudo -u postgres /usr/lib/postgresql/15/bin/pg_ctl stop -D /var/lib/postgresql/15/main

# Stop Redis manually
redis-cli shutdown
```

### 7. Files to Keep for Future Docker Deployment
These files remain unchanged and ready for when Docker becomes available:
- `backend/Dockerfile` - Multi-stage build using Eclipse Temurin Java 26
- `docker-compose.yml` - Orchestration for PostgreSQL 15-alpine, Redis 7-alpine, and backend
- `src/main/resources/application-docker.yml` - Docker-specific configuration

### 8. Dependencies and Assumptions
- Ubuntu-based system with apt package manager
- sudo privileges available (running as root in this environment)
- Spring Boot Actuator is configured (confirmed in pom.xml)
- Java 26 and Maven are already installed (verified from earlier builds)
- No frontend services need to be configured at this stage (frontend directories are empty)
- In PRoot environment, systemd is not available as PID 1, so we use SysV init (service command) or manual daemon startup

### 9. Verification Commands Summary (PRoot Compatible)

```bash
# 1. Install services
sudo apt update && sudo apt install -y postgresql-15 postgresql-client-15 redis-server

# 2. Start services (using service command)
sudo service postgresql start
sudo service redis-server start

# 3. Setup database
sudo -i -u postgres psql -c "CREATE DATABASE izzy_learning_dev;"
sudo -i -u postgres psql -c "CREATE USER dev_user WITH PASSWORD 'dev_pass';"
sudo -i -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE izzy_learning_dev TO dev_user;"

# 4. Verify services
redis-cli ping                  # Should return PONG
psql -h localhost -U dev_user -d izzy_learning_dev -W  # Connect with password 'dev_pass'

# 5. Run application
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# 6. Verify application
curl -s http://localhost:8080/actuator/health  # Should show {"status":"UP"}
```

### 10. Troubleshooting
- **Service command not found**: Use the manual startup commands provided in sections 1 and 2.
- **Port conflicts**: Ensure nothing else is using ports 5432 (PostgreSQL) or 6379 (Redis)
- **Authentication failures**: Double-check username/password in application-dev.yml matches created credentials
- **Service not started**: Check status with `sudo service postgresql status` and `sudo service redis-server status`
- **Logs**: 
  - PostgreSQL: `/var/log/postgresql/postgresql-15-main.log`
  - Redis: `/var/log/redis/redis-server.log`
- **Manual startup paths**: If your installation paths differ, adjust the manual startup commands accordingly.