# 🌾 Agri Mitra - Smart Agricultural Bidding & Supply Chain Platform

![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.4-brightgreen?logo=springboot)
![Angular](https://img.shields.io/badge/Angular-16-red?logo=angular)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue?logo=mysql)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)
![License](https://img.shields.io/badge/License-MIT-yellow)

**Agri Mitra** is a modern full-stack web application designed to connect farmers directly with vendors and administrators. It facilitates crop listing, transparent bidding, order tracking, and administrative management to empower agricultural commerce.

---

## 🚀 Quick Start (Run Anywhere in 1 Command with Docker)

Anyone can spin up the full application stack (MySQL + Backend + Frontend) instantly using Docker Compose:

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/agri-mitra.git
cd agri-mitra

# Start all services
docker-compose up --build
```

Once running, access:
- **Frontend (Angular)**: [http://localhost:4200](http://localhost:4200)
- **Backend API**: [http://localhost:8080](http://localhost:8080)
- **MySQL Database**: `localhost:3306` (`agrimitra_db`)

---

## 🛠️ Manual Local Development Setup

### Prerequisites
- **Java**: JDK 17
- **Node.js**: v18 or v20+
- **Maven**: 3.8+
- **MySQL**: 8.0 running locally on port `3306`

### 1. Database Setup
Create a MySQL database named `agrimitra_db`:
```sql
CREATE DATABASE agrimitra_db;
```

### 2. Backend Setup (Spring Boot)
```bash
cd backend
# Configure database credentials in src/main/resources/application.properties if needed
mvn clean spring-boot:run
```
The backend will start at `http://localhost:8080` and automatically seed initial default admin data.

### 3. Frontend Setup (Angular)
```bash
cd frontend
npm install
npm start
```
The frontend will start at `http://localhost:4200`.

---

## ☁️ Free Cloud Deployment Guide

Want to host this live on the cloud for your resume or public demo? Follow these simple steps:

### 1. Database (Free MySQL)
- Create a free MySQL database on [Aiven.io](https://aiven.io/), [Railway.app](https://railway.app/), or [Clever Cloud](https://www.clever-cloud.com/).

### 2. Backend (Render.com)
- Connect this GitHub repo to [Render.com](https://render.com/).
- Choose **Docker** environment using `backend/Dockerfile` or **Java** runtime.
- Set environment variables:
  - `SPRING_DATASOURCE_URL`: `jdbc:mysql://<host>:<port>/<db_name>`
  - `SPRING_DATASOURCE_USERNAME`: `<your_db_user>`
  - `SPRING_DATASOURCE_PASSWORD`: `<your_db_password>`

### 3. Frontend (Vercel / Netlify)
- Import the repo into [Vercel](https://vercel.com/) or [Netlify](https://netlify.com/).
- Set **Root Directory** to `frontend`.
- Build Command: `npm run build`
- Output Directory: `dist/frontend`

---

## 📐 Tech Stack & Architecture

- **Frontend**: Angular 16, Angular Material, TailwindCSS, RxJS
- **Backend**: Java 17, Spring Boot 3, Spring Security, Spring Data JPA, JWT Authentication
- **Database**: MySQL 8.0 / Hibernate ORM
- **DevOps**: Docker, Docker Compose, Nginx

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
