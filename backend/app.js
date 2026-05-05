const { Log, logger } = require("../logger");

async function runApp() {
  console.log("App Started");

  await Log("backend", "info", "service", "Application started");

  await Log("backend", "debug", "db", "Fetching user data");

  await Log("backend", "warn", "db", "Slow query detected");

  await Log("backend", "error", "handler", "Invalid input received");

  await Log("backend", "fatal", "db", "Database connection failed");

  
  await logger.info("controller", "User API hit");
  await logger.error("service", "Payment failed");

  console.log("Done Logging");
}

runApp();