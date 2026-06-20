require("dotenv").config();

const app = require("./app");
const { verifyDatabaseConnection } = require("./config/db");

const port = Number(process.env.PORT || 5000);

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is required.");
  process.exit(1);
}

async function startServer() {
  try {
    await verifyDatabaseConnection();
    app.listen(port, () => {
      console.log(`API listening on port ${port}`);
    });
  } catch (error) {
    console.error("Unable to connect to MySQL:", error.message);
    process.exit(1);
  }
}

startServer();
