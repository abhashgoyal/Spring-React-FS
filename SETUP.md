# LinkedIn Microservices - Setup Guide

## Prerequisites

1. **Java 17+** - Download from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://openjdk.org/)
2. **Maven 3.8+** - Download from [Apache Maven](https://maven.apache.org/download.cgi)
3. **MySQL 8.0+** - Download from [MySQL](https://dev.mysql.com/downloads/mysql/)
4. **Node.js 18+** - Download from [Node.js](https://nodejs.org/)
5. **Consul** - Download from [HashiCorp Consul](https://www.consul.io/downloads)

## Step-by-Step Setup

### 1. Start Consul (Service Discovery)

```bash
# Option 1: Using Docker
docker run -d -p 8500:8500 consul:latest

# Option 2: Using Binary
consul agent -dev
```

Verify Consul is running: http://localhost:8500

### 2. Setup MySQL Database

```bash
# Start MySQL (if using Docker)
docker run -d -p 3306:3306 -e MYSQL_ROOT_PASSWORD=root mysql:8.0

# Or use your local MySQL installation
mysql -u root -p
```

Run the DDL scripts:
```bash
mysql -u root -p < database-scripts/user-service-ddl.sql
mysql -u root -p < database-scripts/content-service-ddl.sql
mysql -u root -p < database-scripts/network-service-ddl.sql
mysql -u root -p < database-scripts/recruitment-service-ddl.sql
```

### 3. Build Backend Services

```bash
# From project root
mvn clean install

# This will build all microservices:
# - gateway-service
# - user-service
# - content-service
# - network-service
# - recruitment-service
```

### 4. Run Backend Services

Start services in this order:

**Terminal 1 - Gateway Service:**
```bash
cd gateway-service
java -jar target/gateway-service-1.0.0.jar
```

**Terminal 2 - User Service:**
```bash
cd user-service
java -jar target/user-service-1.0.0.jar
```

**Terminal 3 - Content Service:**
```bash
cd content-service
java -jar target/content-service-1.0.0.jar
```

**Terminal 4 - Network Service:**
```bash
cd network-service
java -jar target/network-service-1.0.0.jar
```

**Terminal 5 - Recruitment Service:**
```bash
cd recruitment-service
java -jar target/recruitment-service-1.0.0.jar
```

### 5. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at: http://localhost:4200

## Service Ports

- **Gateway Service**: 8080
- **User Service**: 8081
- **Content Service**: 8082
- **Network Service**: 8083
- **Recruitment Service**: 8084
- **Frontend**: 4200
- **Consul**: 8500
- **MySQL**: 3306

## Testing the Application

1. **Register a new user** at http://localhost:4200/register
2. **Login** with your credentials
3. **Complete profile setup** (first time login)
4. **Explore features**:
   - Create posts and articles
   - View connections
   - Browse and apply for jobs
   - Manage applications

## API Documentation

Swagger UI available at: http://localhost:8080/swagger-ui.html

## Troubleshooting

### Service Discovery Issues
- Ensure Consul is running on port 8500
- Check service registration in Consul UI: http://localhost:8500

### Database Connection Issues
- Verify MySQL is running
- Check database credentials in `application.yml` files
- Ensure databases are created

### Port Conflicts
- Check if ports 8080-8084 are available
- Modify ports in `application.yml` if needed

### Frontend CORS Issues
- Backend services have CORS enabled for localhost:4200
- If issues persist, check gateway service configuration

## Running Multiple Instances (Load Balancing)

To test load balancing, run multiple instances of each service with different ports:

```bash
# User Service Instance 1
java -jar user-service/target/user-service-1.0.0.jar --server.port=8081

# User Service Instance 2
java -jar user-service/target/user-service-1.0.0.jar --server.port=8085
```

The gateway will automatically load balance between instances.

