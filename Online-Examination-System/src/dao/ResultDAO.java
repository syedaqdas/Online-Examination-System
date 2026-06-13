package dao;

import model.Result;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class ResultDAO {
    public void saveResult(int studentId, int examId, int score, int totalQuestions) throws SQLException {
        String sql = "INSERT INTO results (student_id, exam_id, score, total_questions) VALUES (?, ?, ?, ?)";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, studentId);
            statement.setInt(2, examId);
            statement.setInt(3, score);
            statement.setInt(4, totalQuestions);
            statement.executeUpdate();
        }
    }

    public List<Result> getResultsByStudentId(int studentId) throws SQLException {
        String sql = "SELECT r.result_id, r.student_id, r.exam_id, s.name AS student_name, e.exam_name, r.score, r.total_questions, r.submitted_at "
                + "FROM results r "
                + "JOIN students s ON r.student_id = s.student_id "
                + "JOIN exams e ON r.exam_id = e.exam_id "
                + "WHERE r.student_id = ? "
                + "ORDER BY r.submitted_at DESC";

        List<Result> results = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, studentId);

            try (ResultSet resultSet = statement.executeQuery()) {
                while (resultSet.next()) {
                    results.add(mapResult(resultSet));
                }
            }
        }

        return results;
    }

    public List<Result> getAllResults() throws SQLException {
        String sql = "SELECT r.result_id, r.student_id, r.exam_id, s.name AS student_name, e.exam_name, r.score, r.total_questions, r.submitted_at "
                + "FROM results r "
                + "JOIN students s ON r.student_id = s.student_id "
                + "JOIN exams e ON r.exam_id = e.exam_id "
                + "ORDER BY r.submitted_at DESC";

        List<Result> results = new ArrayList<>();

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet resultSet = statement.executeQuery()) {
            while (resultSet.next()) {
                results.add(mapResult(resultSet));
            }
        }

        return results;
    }

    private Result mapResult(ResultSet resultSet) throws SQLException {
        return new Result(
                resultSet.getInt("result_id"),
                resultSet.getInt("student_id"),
                resultSet.getInt("exam_id"),
                resultSet.getString("student_name"),
                resultSet.getString("exam_name"),
                resultSet.getInt("score"),
                resultSet.getInt("total_questions"),
                resultSet.getTimestamp("submitted_at")
        );
    }
}
