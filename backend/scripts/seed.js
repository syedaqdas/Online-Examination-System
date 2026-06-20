require("dotenv").config();

const bcrypt = require("bcryptjs");
const { pool, verifyDatabaseConnection } = require("../src/config/db");

async function upsertUser({ name, email, password, role, course = null }) {
  const passwordHash = await bcrypt.hash(password, 12);

  await pool.execute(
    `INSERT INTO users (name, email, password_hash, role, course)
     VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       password_hash = VALUES(password_hash),
       role = VALUES(role),
       course = VALUES(course)`,
    [name, email, passwordHash, role, course]
  );
}

async function seed() {
  await verifyDatabaseConnection();

  await upsertUser({
    name: "System Administrator",
    email: "admin@example.com",
    password: "Admin@123",
    role: "admin"
  });

  await upsertUser({
    name: "Syed Aqdas Imam",
    email: "student@example.com",
    password: "Student@123",
    role: "student",
    course: "Computer Science Engineering"
  });

  console.log("Seed users created.");
  console.log("Admin: admin@example.com / Admin@123");
  console.log("Student: student@example.com / Student@123");
}

seed()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
