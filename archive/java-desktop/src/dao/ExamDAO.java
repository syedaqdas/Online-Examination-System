package dao;

import model.Exam;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class ExamDAO {
    public void addExam(Exam exam) throws SQLException {
        String sql = "INSERT INTO exams (exam_name, subject, total_marks) VALUES (?, ?, ?)";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, exam.getExamName());
            statement.setString(2, exam.getSubject());
            statement.setInt(3, exam.getTotalMarks());
            statement.executeUpdate();
        }
    }

    public Exam findById(int examId) throws SQLException {
        String sql = "SELECT * FROM exams WHERE exam_id = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, examId);

            try (ResultSet resultSet = statement.executeQuery()) {
                if (resultSet.next()) {
                    return mapExam(resultSet);
                }
            }
        }

        return null;
    }

    public List<Exam> getAllExams() throws SQLException {
        String sql = "SELECT * FROM exams ORDER BY exam_id";
        List<Exam> exams = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet resultSet = statement.executeQuery()) {
            while (resultSet.next()) {
                exams.add(mapExam(resultSet));
            }
        }

        return exams;
    }

    private Exam mapExam(ResultSet resultSet) throws SQLException {
        return new Exam(
                resultSet.getInt("exam_id"),
                resultSet.getString("exam_name"),
                resultSet.getString("subject"),
                resultSet.getInt("total_marks")
        );
    }
}
