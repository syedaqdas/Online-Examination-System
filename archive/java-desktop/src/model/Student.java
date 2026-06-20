package model;

public class Student {
    private int studentId;
    private String name;
    private String email;
    private String password;
    private String course;

    public Student(int studentId, String name, String email, String password, String course) {
        this.studentId = studentId;
        this.name = name;
        this.email = email;
        this.password = password;
        this.course = course;
    }

    public Student(String name, String email, String password, String course) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.course = course;
    }

    public int getStudentId() {
        return studentId;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPassword() {
        return password;
    }

    public String getCourse() {
        return course;
    }

    @Override
    public String toString() {
        return "ID: " + studentId
                + " | Name: " + name
                + " | Email: " + email
                + " | Course: " + course;
    }
}
