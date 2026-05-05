require("dotenv").config();
const fetch = require("node-fetch");

const LOG_API_URL = process.env.LOG_API_URL;
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;

async function Log(stack, level, pkg, message) {
  try {
    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${ACCESS_TOKEN}`
      },
      body: JSON.stringify({
        stack: stack.toLowerCase(),
        level: level.toLowerCase(),
        package: pkg.toLowerCase(),
        message: message
      })
    });

    const data = await response.json();

    console.log("Log Created:", data);
    return data;
  } catch (error) {
    console.error("Logging Failed:", error.message);
  }
}

const logger = {
  info: (pkg, msg) => Log("backend", "info", pkg, msg),
  error: (pkg, msg) => Log("backend", "error", pkg, msg),
  warn: (pkg, msg) => Log("backend", "warn", pkg, msg),
  debug: (pkg, msg) => Log("backend", "debug", pkg, msg),
  fatal: (pkg, msg) => Log("backend", "fatal", pkg, msg)
};

module.exports = { Log, logger };