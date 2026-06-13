CREATE DATABASE IF NOT EXISTS online_examination;
USE online_examination;

DROP TABLE IF EXISTS results;
DROP TABLE IF EXISTS questions;
DROP TABLE IF EXISTS exams;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS admins;

CREATE TABLE admins (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    course VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE exams (
    exam_id INT AUTO_INCREMENT PRIMARY KEY,
    exam_name VARCHAR(100) NOT NULL,
    subject VARCHAR(100) NOT NULL,
    total_marks INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE questions (
    question_id INT AUTO_INCREMENT PRIMARY KEY,
    exam_id INT NOT NULL,
    question_text TEXT NOT NULL,
    option_a VARCHAR(255) NOT NULL,
    option_b VARCHAR(255) NOT NULL,
    option_c VARCHAR(255) NOT NULL,
    option_d VARCHAR(255) NOT NULL,
    correct_option CHAR(1) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_question_exam
        FOREIGN KEY (exam_id)
        REFERENCES exams(exam_id)
        ON DELETE CASCADE,
    CONSTRAINT chk_correct_option
        CHECK (correct_option IN ('A', 'B', 'C', 'D'))
);

CREATE TABLE results (
    result_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    exam_id INT NOT NULL,
    score INT NOT NULL,
    total_questions INT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_result_student
        FOREIGN KEY (student_id)
        REFERENCES students(student_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_result_exam
        FOREIGN KEY (exam_id)
        REFERENCES exams(exam_id)
        ON DELETE CASCADE
);

INSERT INTO admins (username, password) VALUES
('admin', 'admin123');

INSERT INTO students (name, email, password, course) VALUES
('Syed Aqdas Imam', 'student1@example.com', 'student123', 'Computer Science Engineering'),
('Rahul Sharma', 'rahul@example.com', 'rahul123', 'Computer Science Engineering'),
('Ananya Rao', 'ananya@example.com', 'ananya123', 'Information Science Engineering');

INSERT INTO exams (exam_name, subject, total_marks) VALUES
('Java Basics Test', 'Java', 5),
('Database Fundamentals Test', 'MySQL', 5);

INSERT INTO questions (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option) VALUES
(1, 'Which keyword is used to create a class in Java?', 'function', 'class', 'define', 'struct', 'B'),
(1, 'Which method is the entry point of a Java program?', 'start()', 'run()', 'main()', 'execute()', 'C'),
(1, 'Which concept allows the same method name with different parameters?', 'Inheritance', 'Encapsulation', 'Method Overloading', 'Abstraction', 'C'),
(1, 'Which access modifier provides the widest visibility?', 'private', 'protected', 'default', 'public', 'D'),
(1, 'Which package contains the Scanner class?', 'java.io', 'java.util', 'java.sql', 'java.net', 'B'),
(2, 'Which SQL command is used to retrieve data from a table?', 'INSERT', 'SELECT', 'UPDATE', 'DELETE', 'B'),
(2, 'Which key uniquely identifies each record in a table?', 'Foreign Key', 'Candidate Key', 'Primary Key', 'Composite Key', 'C'),
(2, 'Which clause is used to filter records in SQL?', 'ORDER BY', 'GROUP BY', 'WHERE', 'JOIN', 'C'),
(2, 'Which JDBC interface is used to execute parameterized queries?', 'Statement', 'PreparedStatement', 'ResultSet', 'Connection', 'B'),
(2, 'Which SQL command is used to remove all records from a table quickly?', 'DROP', 'TRUNCATE', 'ALTER', 'CREATE', 'B');

INSERT INTO results (student_id, exam_id, score, total_questions) VALUES
(1, 1, 4, 5),
(2, 2, 3, 5);
