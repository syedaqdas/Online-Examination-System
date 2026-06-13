package model;

public class Question {
    private int questionId;
    private int examId;
    private String questionText;
    private String optionA;
    private String optionB;
    private String optionC;
    private String optionD;
    private String correctOption;

    public Question(int questionId, int examId, String questionText, String optionA, String optionB, String optionC, String optionD, String correctOption) {
        this.questionId = questionId;
        this.examId = examId;
        this.questionText = questionText;
        this.optionA = optionA;
        this.optionB = optionB;
        this.optionC = optionC;
        this.optionD = optionD;
        this.correctOption = correctOption;
    }

    public Question(int examId, String questionText, String optionA, String optionB, String optionC, String optionD, String correctOption) {
        this.examId = examId;
        this.questionText = questionText;
        this.optionA = optionA;
        this.optionB = optionB;
        this.optionC = optionC;
        this.optionD = optionD;
        this.correctOption = correctOption;
    }

    public int getQuestionId() {
        return questionId;
    }

    public int getExamId() {
        return examId;
    }

    public String getQuestionText() {
        return questionText;
    }

    public String getOptionA() {
        return optionA;
    }

    public String getOptionB() {
        return optionB;
    }

    public String getOptionC() {
        return optionC;
    }

    public String getOptionD() {
        return optionD;
    }

    public String getCorrectOption() {
        return correctOption;
    }

    public String displayForExam() {
        return questionText + "\n"
                + "A. " + optionA + "\n"
                + "B. " + optionB + "\n"
                + "C. " + optionC + "\n"
                + "D. " + optionD;
    }

    @Override
    public String toString() {
        return "Question ID: " + questionId
                + " | Exam ID: " + examId
                + " | Question: " + questionText
                + " | Correct Option: " + correctOption;
    }
}
