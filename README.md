# Let's Wander — Full-Stack Travel & Tour Package Booking Platform

A complete full-stack Travel & Tour Package Booking web application built with **Next.js (App Router + TypeScript + Tailwind CSS)**, **Java 17+ Spring Boot**, and a **local CSV database** (`backend/data/*.csv` + `backend/data/uploads/`).

---

## Project Structure

```text
nawara_ap/
├── start-app.bat        # One-click Windows launcher (starts Backend + Frontend)
├── package.json         # Root monorepo scripts
├── backend/             # Java Spring Boot REST API (Port 8080)
│   ├── pom.xml
│   ├── data/            # Local CSV database & uploaded package images
│   │   ├── packages.csv
│   │   ├── bookings.csv
│   │   ├── callbacks.csv
│   │   ├── admins.csv
│   │   └── uploads/
│   └── src/
└── frontend/            # Next.js Frontend (Port 3000)
    ├── package.json
    └── src/
```

---

## Prerequisites
- **Java 17+** (`java -version`)
- **Apache Maven** (`mvn -v`) *(optional if running the pre-built `backend/target/letswander-backend-1.0.0.jar`)*
- **Node.js 18+** & **npm** (`node -v`, `npm -v`)

---

## Quick Start (Windows)

Double-click **`start-app.bat`** in the root folder, or run the two commands below in separate terminals:

### 1. Start the Backend (Port `8080`)
```powershell
mvn spring-boot:run -f backend/pom.xml
```
*(Or run the packaged JAR directly: `java -jar backend/target/letswander-backend-1.0.0.jar`)*

### 2. Start the Frontend (Port `3000`)
If running on a new computer for the first time, install frontend packages first:
```powershell
npm install --prefix frontend
```
Then start the Next.js server:
```powershell
npm run dev
```

---

## URLs & Admin Credentials

- **Website Home Page**: `http://localhost:3000`
- **Admin Dashboard**: `http://localhost:3000/admin`
- **Backend API Health**: `http://localhost:8080/api/health`

### Default Admin Login
- **Username (Email)**: `nabarat03.j@gmail.com`
- **Password**: `admin123`

*(You can add additional Admin User IDs & Passwords inside the **Admin Users** tab once signed in.)*
