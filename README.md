# LinkedIn Microservices Application

A professional networking platform built with microservices architecture using Spring Boot and Angular.

## Architecture

This application uses Microservice Architecture with the following services:

- **Gateway Service**: Entry point for all microservices (Port: 8080)
- **User Service**: User authentication and profile management (Port: 8081)
- **Content Service**: Posts and engagement management (Port: 8082)
- **Network Service**: Networking and connections (Port: 8083)
- **Recruitment Service**: Job listings and applications (Port: 8084)

## Technology Stack

### Backend
- Spring Boot 3.2.0
- Spring Cloud Gateway
- Spring Cloud Consul
- Spring Data JPA
- Spring Security
- OAuth2
- Resilience4j (Circuit Breaker)
- MySQL
- Lombok
- ModelMapper

### Frontend
- React 18
- JavaScript/JSX
- Bootstrap 5
- React Router
- Axios

## Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- MySQL 8.0+
- Consul (for service discovery)

## Setup Instructions

### 1. Database Setup
```sql
-- Run the DDL scripts in the database-scripts directory
-- Create databases: linkedin_user, linkedin_content, linkedin_network, linkedin_recruitment
```

### 2. Consul Setup
```bash
# Download and start Consul
consul agent -dev
```

### 3. Build Backend Services
```bash
mvn clean install
```

### 4. Run Services
```bash
# Start each service in order:
java -jar gateway-service/target/gateway-service-1.0.0.jar
java -jar user-service/target/user-service-1.0.0.jar
java -jar content-service/target/content-service-1.0.0.jar
java -jar network-service/target/network-service-1.0.0.jar
java -jar recruitment-service/target/recruitment-service-1.0.0.jar
```

### 5. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## API Documentation

Swagger UI available at: http://localhost:8080/swagger-ui.html

## Testing

Run tests with:
```bash
mvn test
```

Code coverage target: 80%+

## User Stories Implemented

- US 01: User Registration
- US 02: Login with Circuit Breaker
- US 03: Profile Setup
- US 04: Posts and Article Creation
- US 05: View Connections
- US 06: Job Listings
- US 07: Apply for Jobs
- US 08: Log Out

## Project Structure

```
linkedin-microservices/
├── gateway-service/
├── user-service/
├── content-service/
├── network-service/
├── recruitment-service/
├── frontend/
└── database-scripts/
```

# Spring-React-FS
