require("dotenv").config();
const express = require("express");
const path = require("path");
const connectDatabase = require("./startup/database");

async function start() {
  require("./startup/logging");
  require("./startup/config")();

  await connectDatabase();

  const app = express();
  require("./startup/cors")(app);
  require("./startup/routes")(app);

  const port = process.env.PORT || 3500;
  app.listen(port, () => {
    console.log(`listening on port ${port}`);
  });
}

start().catch((err) => {
  console.error("❌ Failed to start server - Error Details:");
  console.error(err); 
  process.exit(1);
});