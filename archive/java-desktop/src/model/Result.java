package model;

import java.sql.Timestamp;

public class Result {
    private int resultId;
    private int studentId;
    private int examId;
    private String studentName;
    private String examName;
    private int score;
    private int totalQuestions;
    private Timestamp submittedAt;

    public Result(int resultId, int studentId, int examId, String studentName, String examName, int score, int totalQuestions, Timestamp submittedAt) {
        this.resultId = resultId;
        this.studentId = studentId;
        this.examId = examId;
        this.studentName = studentName;
        this.examName = examName;
        this.score = score;
        this.totalQuestions = totalQuestions;
        this.submittedAt = submittedAt;
    }

    public int getResultId() {
        return resultId;
    }

    public int getStudentId() {
        return studentId;
    }

    public int getExamId() {
        return examId;
    }

    public String getStudentName() {
        return studentName;
    }

    public String getExamName() {
        return examName;
    }

    public int getScore() {
        return score;
    }

    public int getTotalQuestions() {
        return totalQuestions;
    }

    public Timestamp getSubmittedAt() {
        return submittedAt;
    }

    @Override
    public String toString() {
        return "Result ID: " + resultId
                + " | Student: " + studentName
                + " | Exam: " + examName
                + " | Score: " + score + "/" + totalQuestions
                + " | Submitted At: " + submittedAt;
    }
}
