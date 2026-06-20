CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'student') NOT NULL DEFAULT 'student',
    course VARCHAR(120) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS exams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(160) NOT NULL,
    subject VARCHAR(120) NOT NULL,
    description TEXT NULL,
    duration_minutes INT NOT NULL DEFAULT 30,
    total_marks INT NOT NULL DEFAULT 10,
    status ENUM('draft', 'published') NOT NULL DEFAULT 'draft',
    created_by INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_exam_creator
        FOREIGN KEY (created_by) REFERENCES users(id)
        ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    exam_id INT NOT NULL,
    question_text TEXT NOT NULL,
    option_a VARCHAR(255) NOT NULL,
    option_b VARCHAR(255) NOT NULL,
    option_c VARCHAR(255) NOT NULL,
    option_d VARCHAR(255) NOT NULL,
    correct_option ENUM('A', 'B', 'C', 'D') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_question_exam
        FOREIGN KEY (exam_id) REFERENCES exams(id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    exam_id INT NOT NULL,
    score INT NOT NULL,
    total_questions INT NOT NULL,
    percentage DECIMAL(5, 2) NOT NULL,
    answers JSON NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_result_student
        FOREIGN KEY (student_id) REFERENCES users(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_result_exam
        FOREIGN KEY (exam_id) REFERENCES exams(id)
        ON DELETE CASCADE,
    INDEX idx_results_student (student_id),
    INDEX idx_results_exam (exam_id)
);

INSERT INTO exams (title, subject, description, duration_minutes, total_marks, status)
SELECT 'Java Fundamentals', 'Java', 'Test your understanding of Java and object-oriented programming.', 20, 5, 'published'
WHERE NOT EXISTS (SELECT 1 FROM exams WHERE title = 'Java Fundamentals');

SET @java_exam_id = (SELECT id FROM exams WHERE title = 'Java Fundamentals' LIMIT 1);

INSERT INTO questions
    (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option)
SELECT @java_exam_id, 'Which keyword creates a class in Java?', 'function', 'class', 'define', 'struct', 'B'
WHERE NOT EXISTS (
    SELECT 1 FROM questions
    WHERE exam_id = @java_exam_id AND question_text = 'Which keyword creates a class in Java?'
);

INSERT INTO questions
    (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option)
SELECT @java_exam_id, 'Which method is the entry point of a Java program?', 'start()', 'run()', 'main()', 'execute()', 'C'
WHERE NOT EXISTS (
    SELECT 1 FROM questions
    WHERE exam_id = @java_exam_id AND question_text = 'Which method is the entry point of a Java program?'
);

INSERT INTO questions
    (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option)
SELECT @java_exam_id, 'Which concept hides implementation details?', 'Encapsulation', 'Compilation', 'Iteration', 'Serialization', 'A'
WHERE NOT EXISTS (
    SELECT 1 FROM questions
    WHERE exam_id = @java_exam_id AND question_text = 'Which concept hides implementation details?'
);

INSERT INTO questions
    (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option)
SELECT @java_exam_id, 'Which collection does not allow duplicate values?', 'List', 'Queue', 'Set', 'ArrayList', 'C'
WHERE NOT EXISTS (
    SELECT 1 FROM questions
    WHERE exam_id = @java_exam_id AND question_text = 'Which collection does not allow duplicate values?'
);

INSERT INTO questions
    (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option)
SELECT @java_exam_id, 'Which package contains the Scanner class?', 'java.io', 'java.util', 'java.net', 'java.time', 'B'
WHERE NOT EXISTS (
    SELECT 1 FROM questions
    WHERE exam_id = @java_exam_id AND question_text = 'Which package contains the Scanner class?'
);
