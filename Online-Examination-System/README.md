# Online Examination System

## Overview

The **Online Examination System** is a Java, MySQL, JDBC, and OOP based console application that allows students to log in, take MCQ exams, submit answers, and view scores. It also provides an admin module to manage students, questions, exams, and results.

This project is designed as a clean academic and internship portfolio project. It demonstrates object-oriented programming, DAO architecture, JDBC `PreparedStatement`, database normalization, validation, exception handling, and service-layer business logic.

## Features

### Student Features

- Student login using email and password
- View available exams
- Start an MCQ exam
- Submit answers through the console
- Automatic score calculation
- Store exam results in MySQL
- View previous exam results

### Admin Features

- Admin login using username and password
- Add student records
- Create exams
- Add MCQ questions
- View questions
- View all student results

## Tech Stack

- **Language:** Java
- **Database:** MySQL
- **Database Connectivity:** JDBC
- **Query Language:** SQL
- **Architecture:** Model, DAO, Service
- **Tools:** Git, GitHub

## Folder Structure

```text
Online-Examination-System/
├── README.md
├── .gitignore
├── src/
│   ├── Main.java
│   ├── model/
│   │   ├── Student.java
│   │   ├── Admin.java
│   │   ├── Question.java
│   │   ├── Exam.java
│   │   └── Result.java
│   ├── dao/
│   │   ├── DatabaseConnection.java
│   │   ├── StudentDAO.java
│   │   ├── QuestionDAO.java
│   │   ├── ExamDAO.java
│   │   └── ResultDAO.java
│   └── service/
│       ├── AuthService.java
│       ├── ExamService.java
│       └── AdminService.java
├── database/
│   └── online_examination.sql
└── screenshots/
```

## Database Tables

### admins

Stores admin login credentials.

| Column | Description |
|---|---|
| admin_id | Unique admin ID |
| username | Admin username |
| password | Admin password |

### students

Stores student login and profile details.

| Column | Description |
|---|---|
| student_id | Unique student ID |
| name | Student name |
| email | Student email |
| password | Student password |
| course | Student course |

### exams

Stores exam details.

| Column | Description |
|---|---|
| exam_id | Unique exam ID |
| exam_name | Exam title |
| subject | Exam subject |
| total_marks | Total marks |

### questions

Stores MCQ questions linked to exams.

| Column | Description |
|---|---|
| question_id | Unique question ID |
| exam_id | Linked exam ID |
| question_text | Question statement |
| option_a | First option |
| option_b | Second option |
| option_c | Third option |
| option_d | Fourth option |
| correct_option | Correct answer option |

### results

Stores student exam scores.

| Column | Description |
|---|---|
| result_id | Unique result ID |
| student_id | Linked student ID |
| exam_id | Linked exam ID |
| score | Student score |
| total_questions | Number of questions attempted |
| submitted_at | Submission timestamp |

## How to Run

### 1. Clone the Repository

```bash
git clone https://github.com/syedaqdas/Online-Examination-System.git
cd Online-Examination-System
```

### 2. Create and Import the Database

Open MySQL and run:

```sql
CREATE DATABASE online_examination;
```

Import the SQL file:

```bash
mysql -u root -p online_examination < database/online_examination.sql
```

### 3. Update Database Credentials

Open:

```text
src/dao/DatabaseConnection.java
```

Update the credentials:

```java
private static final String URL = "jdbc:mysql://localhost:3306/online_examination";
private static final String USERNAME = "root";
private static final String PASSWORD = "your_password";
```

### 4. Add MySQL JDBC Driver

Download MySQL Connector/J and place the jar file inside a local `lib/` folder.

Example compile command:

```bash
javac -cp "lib/mysql-connector-j.jar" -d out src/Main.java src/model/*.java src/dao/*.java src/service/*.java
```

Example run command on Windows:

```bash
java -cp "out;lib/mysql-connector-j.jar" Main
```

Example run command on macOS/Linux:

```bash
java -cp "out:lib/mysql-connector-j.jar" Main
```

## Sample Login Credentials

### Admin

```text
Username: admin
Password: admin123
```

### Student

```text
Email: student1@example.com
Password: student123
```

## Screenshots

Add screenshots of the application here.

```text
screenshots/
├── main-menu.png
├── admin-dashboard.png
├── student-dashboard.png
├── exam-screen.png
└── result-screen.png
```

## Future Improvements

- Add password hashing
- Add timer-based exams
- Add question randomization
- Add negative marking
- Add topic-wise reports
- Add GUI using JavaFX or Swing
- Build a web version using Java backend and React frontend

## Author

**Syed Aqdas Imam**  
Computer Science Engineering Student  
Cambridge Institute of Technology, Bangalore
