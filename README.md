## [Employee Task Management Backend Repository Link](https://github.com/wevak/employee-task-management)

## 🛠️ Technology Stack

### Frontend
- **React 19.2.7** - React UI Library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Bootstrap 5.3.8** - UI components
- **React Bootstrap 2.10.10** - React UI components

### Backend
- **Spring Boot** - Main framework
- **Spring Security** - Authentication & Authorization
- **Spring Data JPA** - Database operations
- **PostgreSQL** - Database
- **JWT** - Token-based authorization
- **Maven** - Dependency management

## Setup Instructions

Ensure the following prerequisite software being installed on your system:

- Java 17 or later
- Maven 3.8+
- Node.js 18+ and npm
- PostgreSQL 14+
- Git (optional)

---

## 1. Cloning the Repository

```bash
git clone https://github.com/wevak/employee-task-management.git
cd employee-task-management
```

or import the backend application in your preferred IDE(STS or IntelliJ) workspace

---

## 2. PostgreSQL Database Setup

### Starting PostgreSQL Database Server

Make sure the PostgreSQL service is running.

### Create Database

```sql
CREATE DATABASE emptaskdb;
```
### Update Database Configuration

Open the Spring Boot project's `application.properties` and update the database credentials.

Example:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/emptaskdb
spring.datasource.username=postgres
spring.datasource.password=your_password
```
---

## 3. Run the Spring Boot Backend
To run the main application class from your IDE(STS or IntelliJ).

The backend will start at:

```
http://localhost:8080
```

---

## 4. Run the React Frontend

```bash
git clone https://github.com/wevak/react-employee-task-management.git
cd react-employee-task-management
```

### Installing Dependencies

```bash
npm i
```

### Starting the Frontend Development Server

```bash
npm run dev
```

The React application will be available at:

```
http://localhost:5173
```

---

## 5. Steps for Login at first place

After starting both applications:

- Frontend: http://localhost:5173
- Backend API: http://localhost:8080

Navigate to the frontend server url and navigate to the register page and then register a new user as admin and manually update the role in PostgreSQL database server as role "ROLE_ADMIN".

And register further users as employee as user's default role is "ROLE_EMPLOYEE"
---

# 🚀 Screenshots
<div>
    <img src="./src/assets/1RegisterPage.png" alt="user register page" style="height: 500px; width:700px;"/>
    <img src="./src/assets/2AdminLogin.png" alt="admin login page" style="height: 500px; width:700px;"/>
    <img src="./src/assets/3AdminDashboard.png" alt="admin dashboard page" style="height: 500px; width:700px;"/>
    <img src="./src/assets/4AdminEmployees.png" alt="admin employees page" style="height: 500px; width:700px;"/>
    <img src="./src/assets/5AdminEmployeeRegistration.png" alt="admin employees registration page" style="height: 500px; width:700px;"/>
    <img src="./src/assets/6AdminTasksList.png" alt="admin tasks list page" style="height: 500px; width:700px;"/>
    <img src="./src/assets/7AdminNewTaskForm.png" alt="admin new task page" style="height: 500px; width:700px;"/>
    <img src="./src/assets/8EmployeeLogin.png" alt="employee login" style="height: 500px; width:700px;"/>
    <img src="./src/assets/9EmployeeAssignedTasks.png" alt="employee assigned tasks page" style="height: 500px; width:700px;"/>
    <img src="./src/assets/10EmployeeTaskUpdation.png" alt="employee task updation form" style="height: 500px; width:700px;"/>
</div>