 const fetch = require("node-fetch");
const getTopNotifications = require("./priority");
require("dotenv").config();

const TOKEN = process.env.ACCESS_TOKEN;

async function run() {

  try {
    const res = await fetch("http://20.207.122.201/evaluation-service/notifications", {
      headers: {
        Authorization: `Bearer ${TOKEN}`
      }
    });

    const data = await res.json();

 
    const notifications = data.notifications || [];

    const top = getTopNotifications(notifications, 5);

    console.log("🔥 Top Notifications:\n", top);

  } catch (err) {
    console.error("Error:", err.message);
  }
}
run();