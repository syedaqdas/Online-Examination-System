package service;

import dao.ExamDAO;
import dao.QuestionDAO;
import dao.ResultDAO;
import dao.StudentDAO;
import model.Exam;
import model.Question;
import model.Result;
import model.Student;

import java.sql.SQLException;
import java.util.List;

public class AdminService {
    private final StudentDAO studentDAO = new StudentDAO();
    private final ExamDAO examDAO = new ExamDAO();
    private final QuestionDAO questionDAO = new QuestionDAO();
    private final ResultDAO resultDAO = new ResultDAO();

    public void addStudent(Student student) throws SQLException {
        validateStudent(student);
        studentDAO.addStudent(student);
    }

    public void addExam(Exam exam) throws SQLException {
        if (isBlank(exam.getExamName()) || isBlank(exam.getSubject()) || exam.getTotalMarks() <= 0) {
            throw new IllegalArgumentException("Exam name, subject, and total marks are required.");
        }

        examDAO.addExam(exam);
    }

    public void addQuestion(Question question) throws SQLException {
        validateQuestion(question);
        questionDAO.addQuestion(question);
    }

    public List<Student> getAllStudents() throws SQLException {
        return studentDAO.getAllStudents();
    }

    public List<Exam> getAllExams() throws SQLException {
        return examDAO.getAllExams();
    }

    public List<Question> getAllQuestions() throws SQLException {
        return questionDAO.getAllQuestions();
    }

    public List<Result> getAllResults() throws SQLException {
        return resultDAO.getAllResults();
    }

    private void validateStudent(Student student) {
        if (isBlank(student.getName()) || isBlank(student.getEmail()) || isBlank(student.getPassword()) || isBlank(student.getCourse())) {
            throw new IllegalArgumentException("All student fields are required.");
        }

        if (!student.getEmail().contains("@")) {
            throw new IllegalArgumentException("Please enter a valid email address.");
        }
    }

    private void validateQuestion(Question question) {
        if (question.getExamId() <= 0
                || isBlank(question.getQuestionText())
                || isBlank(question.getOptionA())
                || isBlank(question.getOptionB())
                || isBlank(question.getOptionC())
                || isBlank(question.getOptionD())) {
            throw new IllegalArgumentException("All question fields are required.");
        }

        String correctOption = question.getCorrectOption();
        if (!("A".equals(correctOption) || "B".equals(correctOption) || "C".equals(correctOption) || "D".equals(correctOption))) {
            throw new IllegalArgumentException("Correct option must be A, B, C, or D.");
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
