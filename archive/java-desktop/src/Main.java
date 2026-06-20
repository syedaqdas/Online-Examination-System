import model.Admin;
import model.Exam;
import model.Question;
import model.Result;
import model.Student;
import service.AdminService;
import service.AuthService;
import service.ExamService;

import java.sql.SQLException;
import java.util.List;
import java.util.Scanner;

public class Main {
    private static final Scanner scanner = new Scanner(System.in);
    private static final AuthService authService = new AuthService();
    private static final AdminService adminService = new AdminService();
    private static final ExamService examService = new ExamService();

    public static void main(String[] args) {
        boolean running = true;

        while (running) {
            printMainMenu();
            int choice = readInt("Enter your choice: ");

            try {
                switch (choice) {
                    case 1:
                        handleStudentLogin();
                        break;
                    case 2:
                        handleAdminLogin();
                        break;
                    case 0:
                        running = false;
                        System.out.println("Thank you for using the Online Examination System.");
                        break;
                    default:
                        System.out.println("Invalid choice. Please try again.");
                }
            } catch (SQLException exception) {
                System.out.println("Database error: " + exception.getMessage());
            } catch (IllegalArgumentException exception) {
                System.out.println("Validation error: " + exception.getMessage());
            }
        }
    }

    private static void printMainMenu() {
        System.out.println("\nOnline Examination System");
        System.out.println("1. Student Login");
        System.out.println("2. Admin Login");
        System.out.println("0. Exit");
    }

    private static void handleStudentLogin() throws SQLException {
        System.out.println("\nStudent Login");
        String email = readString("Email: ");
        String password = readString("Password: ");

        Student student = authService.loginStudent(email, password);
        if (student == null) {
            System.out.println("Invalid student email or password.");
            return;
        }

        System.out.println("Welcome, " + student.getName() + ".");
        showStudentDashboard(student);
    }

    private static void showStudentDashboard(Student student) throws SQLException {
        boolean loggedIn = true;

        while (loggedIn) {
            System.out.println("\nStudent Dashboard");
            System.out.println("1. View Available Exams");
            System.out.println("2. Start Exam");
            System.out.println("3. View My Results");
            System.out.println("0. Logout");

            int choice = readInt("Enter your choice: ");

            switch (choice) {
                case 1:
                    viewAvailableExams();
                    break;
                case 2:
                    startExam(student);
                    break;
                case 3:
                    examService.viewStudentResults(student.getStudentId());
                    break;
                case 0:
                    loggedIn = false;
                    System.out.println("Logged out successfully.");
                    break;
                default:
                    System.out.println("Invalid choice. Please try again.");
            }
        }
    }

    private static void handleAdminLogin() throws SQLException {
        System.out.println("\nAdmin Login");
        String username = readString("Username: ");
        String password = readString("Password: ");

        Admin admin = authService.loginAdmin(username, password);
        if (admin == null) {
            System.out.println("Invalid admin username or password.");
            return;
        }

        System.out.println("Welcome, " + admin.getUsername() + ".");
        showAdminDashboard();
    }

    private static void showAdminDashboard() throws SQLException {
        boolean loggedIn = true;

        while (loggedIn) {
            System.out.println("\nAdmin Dashboard");
            System.out.println("1. Add Student");
            System.out.println("2. View Students");
            System.out.println("3. Add Exam");
            System.out.println("4. View Exams");
            System.out.println("5. Add MCQ Question");
            System.out.println("6. View Questions");
            System.out.println("7. View All Results");
            System.out.println("0. Logout");

            int choice = readInt("Enter your choice: ");

            switch (choice) {
                case 1:
                    addStudent();
                    break;
                case 2:
                    viewStudents();
                    break;
                case 3:
                    addExam();
                    break;
                case 4:
                    viewAvailableExams();
                    break;
                case 5:
                    addQuestion();
                    break;
                case 6:
                    viewQuestions();
                    break;
                case 7:
                    viewAllResults();
                    break;
                case 0:
                    loggedIn = false;
                    System.out.println("Logged out successfully.");
                    break;
                default:
                    System.out.println("Invalid choice. Please try again.");
            }
        }
    }

    private static void addStudent() throws SQLException {
        System.out.println("\nAdd Student");
        String name = readString("Name: ");
        String email = readString("Email: ");
        String password = readString("Password: ");
        String course = readString("Course: ");

        adminService.addStudent(new Student(name, email, password, course));
        System.out.println("Student added successfully.");
    }

    private static void viewStudents() throws SQLException {
        List<Student> students = adminService.getAllStudents();

        if (students.isEmpty()) {
            System.out.println("No students found.");
            return;
        }

        for (Student student : students) {
            System.out.println(student);
        }
    }

    private static void addExam() throws SQLException {
        System.out.println("\nAdd Exam");
        String examName = readString("Exam Name: ");
        String subject = readString("Subject: ");
        int totalMarks = readInt("Total Marks: ");

        adminService.addExam(new Exam(examName, subject, totalMarks));
        System.out.println("Exam added successfully.");
    }

    private static void viewAvailableExams() throws SQLException {
        List<Exam> exams = examService.getAvailableExams();

        if (exams.isEmpty()) {
            System.out.println("No exams found.");
            return;
        }

        for (Exam exam : exams) {
            System.out.println(exam);
        }
    }

    private static void addQuestion() throws SQLException {
        System.out.println("\nAdd MCQ Question");
        int examId = readInt("Exam ID: ");
        String questionText = readString("Question: ");
        String optionA = readString("Option A: ");
        String optionB = readString("Option B: ");
        String optionC = readString("Option C: ");
        String optionD = readString("Option D: ");
        String correctOption = readOption("Correct Option (A/B/C/D): ");

        Question question = new Question(examId, questionText, optionA, optionB, optionC, optionD, correctOption);
        adminService.addQuestion(question);
        System.out.println("Question added successfully.");
    }

    private static void viewQuestions() throws SQLException {
        List<Question> questions = adminService.getAllQuestions();

        if (questions.isEmpty()) {
            System.out.println("No questions found.");
            return;
        }

        for (Question question : questions) {
            System.out.println(question);
        }
    }

    private static void startExam(Student student) throws SQLException {
        viewAvailableExams();
        int examId = readInt("Enter Exam ID to start: ");
        examService.startExam(student, examId, scanner);
    }

    private static void viewAllResults() throws SQLException {
        List<Result> results = adminService.getAllResults();

        if (results.isEmpty()) {
            System.out.println("No results found.");
            return;
        }

        for (Result result : results) {
            System.out.println(result);
        }
    }

    private static String readString(String prompt) {
        System.out.print(prompt);
        return scanner.nextLine().trim();
    }

    private static int readInt(String prompt) {
        while (true) {
            try {
                System.out.print(prompt);
                return Integer.parseInt(scanner.nextLine().trim());
            } catch (NumberFormatException exception) {
                System.out.println("Please enter a valid number.");
            }
        }
    }

    private static String readOption(String prompt) {
        while (true) {
            System.out.print(prompt);
            String option = scanner.nextLine().trim().toUpperCase();

            if (option.equals("A") || option.equals("B") || option.equals("C") || option.equals("D")) {
                return option;
            }

            System.out.println("Invalid option. Please enter A, B, C, or D.");
        }
    }
}
