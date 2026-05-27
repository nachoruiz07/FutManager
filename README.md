# FUT Manager 2026

FUT Manager is a complete web application to manage a Football Ultimate Team. It consists of a Java Spring Boot backend, a React frontend, and a MySQL database, all orchestrated via Docker Compose.

## 🚀 Features
- **Player Management**: Full CRUD for players with detailed attributes (Pace, Shooting, Passing, Dribbling, Defending, Physical).
- **Club/Team Management**: Create, view, update, and delete teams.
- **Premium UI**: Developed with a dark, modern, cyberpunk-like interface using plain CSS and micro-animations.
- **Unit Tested**: The backend business logic is tested with JUnit 5 and Mockito.

## 🛠️ Technology Stack
- **Frontend**: React (Vite), Axios, Lucide React, React Router.
- **Backend**: Java 17, Spring Boot 3, Spring Data JPA, MapStruct, Lombok.
- **Database**: MySQL 8.
- **Containerization**: Docker & Docker Compose.

## 🏃‍♂️ How to Run

1. Make sure you have Docker and Docker Compose installed.
2. In the root of this project, execute:
   ```bash
   docker compose up --build -d
   ```
3. Wait a few seconds for the database and backend to be ready.
4. Access the application:
   - **Frontend**: http://localhost:43871
   - **Backend API**: http://localhost:48732/api
   - **MySQL**: mapped to port 55321 (Credentials: `futadmin` / `FutPass_2026_XYZ`)

## 🧪 Running Tests
To run the automated backend unit tests:
```bash
cd backend
./mvnw clean test
```

## 🏗 Architecture
- **Layered Backend Architecture**: separating Controller, Service, Repository, Mapper, Entity and DTO responsibilities.
- **RESTful API**: mapping standard HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`).
- **Data Transfer Objects (DTOs)**: encapsulating the raw entities ensuring loose coupling between external interfaces and DB structure.
