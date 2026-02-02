const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");

const taskRoutes = require("./routes/task.routes");
// const taskModel = require("./models/task.model");

const app = express();
const PORT = 8082;
const DB_URI = "mongodb://127.0.0.1:27017/task-manager";

mongoose
  .connect(DB_URI)
  .then(() => console.log("DB Connected!"))
  .catch((error) => console.log("Error in connecting to DB", error));

app.use(cors());
app.use(express.json());

// Register routes
app.use("/api/tasks", taskRoutes);

app.listen(PORT, () => {
  console.log(`Backend listening on PORT ${PORT}!`);
});
