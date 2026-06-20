package service;

import dao.ExamDAO;
import dao.QuestionDAO;
import dao.ResultDAO;
import model.Exam;
import model.Question;
import model.Result;
import model.Student;

import java.sql.SQLException;
import java.util.List;
import java.util.Scanner;

public class ExamService {
    private final ExamDAO examDAO = new ExamDAO();
    private final QuestionDAO questionDAO = new QuestionDAO();
    private final ResultDAO resultDAO = new ResultDAO();

    public List<Exam> getAvailableExams() throws SQLException {
        return examDAO.getAllExams();
    }

    public void startExam(Student student, int examId, Scanner scanner) throws SQLException {
        Exam exam = examDAO.findById(examId);
        if (exam == null) {
            System.out.println("Exam not found.");
            return;
        }

        List<Question> questions = questionDAO.getQuestionsByExamId(examId);
        if (questions.isEmpty()) {
            System.out.println("No questions are available for this exam.");
            return;
        }

        int score = 0;
        System.out.println("\nStarting Exam: " + exam.getExamName());
        System.out.println("Subject: " + exam.getSubject());
        System.out.println("Total Questions: " + questions.size());

        for (int index = 0; index < questions.size(); index++) {
            Question question = questions.get(index);
            System.out.println("\nQuestion " + (index + 1));
            System.out.println(question.displayForExam());

            String answer = readOption(scanner, "Enter your answer (A/B/C/D): ");
            if (answer.equalsIgnoreCase(question.getCorrectOption())) {
                score++;
            }
        }

        resultDAO.saveResult(student.getStudentId(), examId, score, questions.size());
        System.out.println("\nExam submitted successfully.");
        System.out.println("Your Score: " + score + "/" + questions.size());
    }

    public void viewStudentResults(int studentId) throws SQLException {
        List<Result> results = resultDAO.getResultsByStudentId(studentId);

        if (results.isEmpty()) {
            System.out.println("No results found.");
            return;
        }

        for (Result result : results) {
            System.out.println(result);
        }
    }

    private String readOption(Scanner scanner, String prompt) {
        while (true) {
            System.out.print(prompt);
            String answer = scanner.nextLine().trim().toUpperCase();

            if (answer.equals("A") || answer.equals("B") || answer.equals("C") || answer.equals("D")) {
                return answer;
            }

            System.out.println("Invalid option. Please enter A, B, C, or D.");
        }
    }
}
