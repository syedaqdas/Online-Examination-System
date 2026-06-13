package service;

import dao.DatabaseConnection;
import dao.StudentDAO;
import model.Admin;
import model.Student;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class AuthService {
    private final StudentDAO studentDAO = new StudentDAO();

    public Student loginStudent(String email, String password) throws SQLException {
        if (isBlank(email) || isBlank(password)) {
            return null;
        }

        return studentDAO.findByEmailAndPassword(email.trim(), password.trim());
    }

    public Admin loginAdmin(String username, String password) throws SQLException {
        if (isBlank(username) || isBlank(password)) {
            return null;
        }

        String sql = "SELECT * FROM admins WHERE username = ? AND password = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, username.trim());
            statement.setString(2, password.trim());

            try (ResultSet resultSet = statement.executeQuery()) {
                if (resultSet.next()) {
                    return new Admin(
                            resultSet.getInt("admin_id"),
                            resultSet.getString("username"),
                            resultSet.getString("password")
                    );
                }
            }
        }

        return null;
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
