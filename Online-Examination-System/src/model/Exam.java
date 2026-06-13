package model;

public class Exam {
    private int examId;
    private String examName;
    private String subject;
    private int totalMarks;

    public Exam(int examId, String examName, String subject, int totalMarks) {
        this.examId = examId;
        this.examName = examName;
        this.subject = subject;
        this.totalMarks = totalMarks;
    }

    public Exam(String examName, String subject, int totalMarks) {
        this.examName = examName;
        this.subject = subject;
        this.totalMarks = totalMarks;
    }

    public int getExamId() {
        return examId;
    }

    public String getExamName() {
        return examName;
    }

    public String getSubject() {
        return subject;
    }

    public int getTotalMarks() {
        return totalMarks;
    }

    @Override
    public String toString() {
        return "Exam ID: " + examId
                + " | Name: " + examName
                + " | Subject: " + subject
                + " | Total Marks: " + totalMarks;
    }
}
