# CampusSphere - Complete Verification & Commands Guide

## ✅ CURRENT STATUS (As of Now)

| Service | Port | Status | PID |
|---------|------|--------|-----|
| **Backend (Spring Boot)** | 8080 | ✅ RUNNING | 40128 |
| **Frontend (React/Vite)** | 5173 | ✅ RUNNING | 39140 |
| **MySQL Database** | 3306 | ✅ RUNNING | 6492 |

---

## 📋 EXACT POWERSHELL COMMANDS TO RUN

### **IMPORTANT: Use These Command Lines in PowerShell**

#### **Command 1: Stop All Running Instances**
```powershell
Get-Process java -ErrorAction SilentlyContinue | Stop-Process -Force; Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep -Seconds 2; Write-Host "All processes stopped" -ForegroundColor Green
```

#### **Command 2: Start Backend (FIRST TERMINAL)**
```powershell
cd "c:\FSAD PROJECT\backend"; .\mvnw.cmd spring-boot:run
```

#### **Command 3: Start Frontend (SECOND TERMINAL - after backend starts)**
```powershell
cd "c:\FSAD PROJECT"; npm run dev
```

---

## 🔍 VERIFICATION COMMANDS

### **Check Running Processes**
```powershell
Get-Process java, node -ErrorAction SilentlyContinue | Select-Object ProcessName, Id | Format-Table
```

### **Check Listening Ports**
```powershell
netstat -ano | Select-String "LISTENING" | Select-String "8080|5173|3306"
```

### **Test Backend Connectivity**
```powershell
$response = Invoke-WebRequest -Uri "http://localhost:8080/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"test","password":"test"}' -ErrorAction SilentlyContinue -UseBasicParsing; Write-Host "Backend Status: $($response.StatusCode)" -ForegroundColor Green
```

### **Test Frontend Connectivity**
```powershell
$response = Invoke-WebRequest -Uri "http://localhost:5173" -UseBasicParsing -ErrorAction SilentlyContinue; Write-Host "Frontend Status: $($response.StatusCode)" -ForegroundColor Green
```

### **Check MySQL Connection**
```powershell
$env:Path += ";C:\Program Files\MySQL\MySQL Server 8.0\bin"; mysql -u root -pkarthik666 -e "SELECT 'MySQL Connected ✓' as Status;"
```

---

## 🎯 STEP-BY-STEP STARTUP PROCESS

### **Step 1: Open First PowerShell Terminal**
```
Press: Win + X → Select "Windows PowerShell"
```

### **Step 2: Start Backend (Copy & Paste)**
```powershell
cd "c:\FSAD PROJECT\backend"; .\mvnw.cmd spring-boot:run
```

**Expected Output:**
```
Tomcat started on port(s): 8080 (http) with context path ''
Started CampusSphereApplication in X.XXX seconds
Database already seeded — skipping init process
```

### **Step 3: Wait for "Database already seeded" message (5-10 seconds)**

### **Step 4: Open Second PowerShell Terminal** 
```
Press: Ctrl + Shift + N (or open new terminal separately)
```

### **Step 5: Start Frontend (Copy & Paste)**
```powershell
cd "c:\FSAD PROJECT"; npm run dev
```

**Expected Output:**
```
VITE v7.3.1 ready in XXX ms
➜ Local: http://localhost:5173/
```

### **Step 6: Open Browser**
```
Navigate to: http://localhost:5173
```

---

## 🔐 LOGIN CREDENTIALS

```
Email:    student@campus.edu
Password: password
Role:     Student
```

---

## 📊 DATABASE DETAILS

```
Host:     localhost
Port:     3306
Database: campussphere
Username: root
Password: karthik666
Sample Data: 12 Users | 8 Events | 9 Clubs
```

---

## ⚠️ TROUBLESHOOTING COMMANDS

### **If Port 8080 is Already Used**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 8080).OwningProcess | Stop-Process -Force
```

### **If Port 5173 is Already Used**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process -Force
```

### **Check All Ports in Use**
```powershell
Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort | Sort-Object LocalPort -Unique | Format-Table
```

### **Kill All Java Processes**
```powershell
Get-Process java -ErrorAction SilentlyContinue | Stop-Process -Force
```

### **Kill All Node Processes**
```powershell
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
```

---

## 📁 KEY PROJECT FILES

```
c:\FSAD PROJECT\
├── backend/                    # Spring Boot Backend
│   ├── mvnw.cmd               # Maven Wrapper (USE THIS, NOT "mvn")
│   ├── src/main/resources/
│   │   └── application.properties  # Database config
│   └── pom.xml                # Dependencies
├── src/                        # React Frontend
│   ├── api.js                 # API client
│   └── App.jsx                # Main component
├── vite.config.js             # Frontend proxy config
├── package.json               # npm dependencies
├── start-backend.ps1          # PowerShell starter script
└── start-backend.bat          # Batch starter script
```

---

## 🎯 WHAT MVNW.CMD IS

**`mvnw.cmd` (Maven Wrapper)** is a local copy of Maven included with the project.

**IMPORTANT:**
- ❌ Do NOT use: `mvn spring-boot:run` (not installed globally)
- ✅ DO use: `.\mvnw.cmd spring-boot:run` (includes Maven locally)

---

## ✅ CONFIRMATION CHECKLIST

Run these commands one by one to verify everything:

```powershell
# 1. Check Java is running
Get-Process java | Measure-Object
# Expected: Count = 3 (or more)

# 2. Check Node is running
Get-Process node | Measure-Object
# Expected: Count = 2 (or more)

# 3. Check Port 8080
netstat -ano | findstr ":8080 "
# Expected: Shows LISTENING

# 4. Check Port 5173
netstat -ano | findstr ":5173 "
# Expected: Shows LISTENING

# 5. Check Port 3306 (MySQL)
netstat -ano | findstr ":3306 "
# Expected: Shows LISTENING

# 6. Test Backend
Invoke-WebRequest -Uri "http://localhost:8080/api/auth/login" -Method POST -ContentType "application/json" -Body '{}' -ErrorAction SilentlyContinue | Select-Object StatusCode
# Expected: 400 or 401 (means backend is responding)

# 7. Test Frontend
Invoke-WebRequest -Uri "http://localhost:5173" -UseBasicParsing -ErrorAction SilentlyContinue | Select-Object StatusCode
# Expected: 200 (success)
```

---

## 🚀 ONE-LINER COMPLETE STARTUP

```powershell
# Terminal 1 & 2 - Copy these exactly as shown
# Terminal 1:
cd "c:\FSAD PROJECT\backend"; .\mvnw.cmd spring-boot:run

# Terminal 2 (after Terminal 1 shows "Database already seeded"):
cd "c:\FSAD PROJECT"; npm run dev
```

---

**Everything is configured and ready. Just follow the commands above!**
