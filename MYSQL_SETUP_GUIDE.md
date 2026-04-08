# MySQL Database Setup Guide - CampusSphere

## ✅ Configuration Updated

Your CampusSphere backend has been configured to connect to MySQL with the following settings:

```properties
# MySQL Connection Details
Host: localhost
Port: 3306
Database: campussphere
Username: root
Password: karthik666
```

---

## 📋 Before Running Backend - Follow These Steps

### Step 1: Verify MySQL is Running
```powershell
# Check if MySQL service is running (Windows)
Get-Service MySQL80

# If not running, start it:
Start-Service MySQL80
```

### Step 2: Create the Database (Important!)
Open MySQL Command Line or MySQL Workbench and run:

```sql
-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS campussphere;

-- Verify it was created
SHOW DATABASES;
```

Or use Command Line:
```powershell
# Connect to MySQL
mysql -u root -p

# When prompted, enter password: karthik666
```

Then in MySQL prompt:
```sql
CREATE DATABASE IF NOT EXISTS campussphere;
EXIT;
```

### Step 3: Verify Connection
```powershell
# Test MySQL connection
mysql -u root -p -h localhost -D campussphere

# When prompted, enter password: karthik666
```

If successful, you should see:
```
mysql>
```

---

## 🚀 Start the Backend

### Step 1: Build Dependencies
```powershell
cd backend
mvn clean install
```

### Step 2: Run Backend (Two Options)

**Option A: Using Maven**
```powershell
cd backend
mvn spring-boot:run
```

**Option B: Using run_backend.bat**
```powershell
./run_backend.bat
```

---

## ✅ Verify Backend is Running

You should see in console:
```
Connected to MySQL successfully!
Spring Boot has started
Press CTRL+C to stop
```

Navigate to: http://localhost:8080/api/health

Expected response:
```json
{
  "status": "UP"
}
```

---

## 📁 Database Configuration Files

### 1. Backend Properties
**Location:** `backend/src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/campussphere?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.driverClassName=com.mysql.cj.jdbc.Driver
spring.datasource.username=root
spring.datasource.password=karthik666
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
spring.jpa.hibernate.ddl-auto=update
```

### 2. Maven Dependencies
**Location:** `backend/pom.xml`

Added dependencies:
- ✅ `mysql-connector-j` (MySQL driver)
- ✅ `spring-boot-starter-data-jpa` (JPA/Hibernate)
- ✅ `spring-boot-starter-web` (REST endpoints)
- ✅ `spring-boot-starter-security` (JWT authentication)

---

## 🔍 Troubleshooting

### Error 1: "Connection Refused"
```
com.mysql.cj.jdbc.exceptions.CommunicationsException: 
Communications link failure
```

**Solution:**
1. Verify MySQL service is running
2. Check hostname: `localhost` (or `127.0.0.1`)
3. Check port: `3306` (default)
4. Use command: `mysql -u root -p` to test connection manually

---

### Error 2: "Access Denied"
```
Access denied for user 'root'@'localhost'
```

**Solution:**
1. Verify password is correct: `karthik666`
2. Test connection: `mysql -u root -p -h localhost`
3. If password was changed, update `application.properties`

---

### Error 3: "Unknown Database"
```
Unknown database 'campussphere'
```

**Solution:**
1. Create database using SQL command above:
```sql
CREATE DATABASE IF NOT EXISTS campussphere;
```
2. Restart backend

---

### Error 4: "Driver Not Found"
```
No suitable driver found for jdbc:mysql://...
```

**Solution:**
1. Rebuild Maven: `mvn clean install`
2. Verify MySQL driver is in dependencies:
```powershell
cd backend
mvn dependency:tree | findstr mysql
```

---

## 📊 Verify Database Schema

After backend starts, check if tables were created:

```powershell
mysql -u root -p
# Enter password: karthik666
# Run:
USE campussphere;
SHOW TABLES;
DESCRIBE user;
```

You should see tables like:
- `user`
- `club`
- `event`
- `sil`
- etc.

---

## 🔐 Security Notes

⚠️ **For Development Only:**
- The MySQL credentials are stored in plain text (`application.properties`)
- In production, use environment variables:
  ```properties
  spring.datasource.password=${DB_PASSWORD}
  spring.datasource.username=${DB_USERNAME}
  ```

---

## 📝 Configuration Summary

| Setting | Value | Status |
|---------|-------|--------|
| Database Type | MySQL | ✅ Configured |
| Host | localhost | ✅ Configured |
| Port | 3306 | ✅ Configured |
| Database | campussphere | ⏳ Need to create |
| Username | root | ✅ Configured |
| Password | karthik666 | ✅ Configured |
| Dialect | MySQL8Dialect | ✅ Configured |
| Driver | mysql-connector-j | ✅ Added to pom.xml |
| DDL Auto | update | ✅ Configured |

---

## 🎯 Quick Start Checklist

- [ ] MySQL service is running
- [ ] Database `campussphere` created
- [ ] Connection tested with: `mysql -u root -p -h localhost -D campussphere`
- [ ] Maven dependencies built: `mvn clean install`
- [ ] Backend started: `mvn spring-boot:run`
- [ ] Health check passes: `http://localhost:8080/api/health`
- [ ] Database tables visible in MySQL

---

## 📞 Next Steps

Once backend is running:
1. Start frontend: `npm run dev`
2. Navigate to: `http://localhost:5173`
3. Test login with credentials
4. Check backend logs for any database errors

---

*Configuration Applied: April 7, 2026*
*MySQL Connection Status: Ready for Setup*
