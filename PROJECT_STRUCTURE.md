# Project Structure

```
linkedin-microservices/
├── gateway-service/              # API Gateway
│   ├── src/main/java/com/linkedin/gateway/
│   └── src/main/resources/
│       └── application.yml
│
├── user-service/                 # User Management Service
│   ├── src/main/java/com/linkedin/user/
│   │   ├── controller/          # REST Controllers
│   │   ├── service/              # Business Logic
│   │   ├── repository/           # Data Access Layer
│   │   ├── entity/               # JPA Entities
│   │   ├── dto/                  # Data Transfer Objects
│   │   ├── exception/            # Custom Exceptions
│   │   └── config/               # Configuration Classes
│   ├── src/test/java/            # Unit Tests
│   └── src/main/resources/
│       └── application.yml
│
├── content-service/              # Content Management Service
│   ├── src/main/java/com/linkedin/content/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── entity/
│   │   ├── dto/
│   │   └── exception/
│   └── src/main/resources/
│       └── application.yml
│
├── network-service/              # Networking Service
│   ├── src/main/java/com/linkedin/network/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── entity/
│   │   ├── dto/
│   │   └── exception/
│   └── src/main/resources/
│       └── application.yml
│
├── recruitment-service/          # Job Recruitment Service
│   ├── src/main/java/com/linkedin/recruitment/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── entity/
│   │   ├── dto/
│   │   └── exception/
│   └── src/main/resources/
│       └── application.yml
│
├── frontend/                     # React Frontend
│   ├── src/
│   │   ├── components/           # React Components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Connections.jsx
│   │   │   ├── Jobs.jsx
│   │   │   └── ...
│   │   ├── context/             # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── services/            # API Services
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   └── package.json
│
├── database-scripts/             # Database DDL Scripts
│   ├── user-service-ddl.sql
│   ├── content-service-ddl.sql
│   ├── network-service-ddl.sql
│   └── recruitment-service-ddl.sql
│
├── pom.xml                       # Root Maven POM
├── README.md                      # Project Documentation
├── SETUP.md                       # Setup Instructions
├── docker-compose.yml            # Docker Compose Configuration
└── .gitignore                    # Git Ignore Rules
```

## Architecture Layers

### Backend Services (Each Microservice)

1. **Controller Layer** - Handles HTTP requests/responses
2. **Service Layer** - Business logic and orchestration
3. **Repository Layer** - Data access using Spring Data JPA
4. **Entity Layer** - JPA entities representing database tables
5. **DTO Layer** - Data Transfer Objects for API communication
6. **Exception Layer** - Custom exceptions and global exception handling

### Frontend

1. **Components** - React functional components for each feature
2. **Context** - React Context API for state management (Auth)
3. **Services** - Axios-based API services
4. **Routes** - React Router configuration

## Key Technologies

- **Spring Boot 3.2.0** - Backend framework
- **Spring Cloud Gateway** - API Gateway
- **Spring Cloud Consul** - Service discovery
- **Spring Data JPA** - Data persistence
- **MySQL** - Relational database
- **React 18** - Frontend framework
- **Bootstrap 5** - UI styling
- **Resilience4j** - Circuit breaker pattern
- **Lombok** - Code generation
- **ModelMapper** - Object mapping

