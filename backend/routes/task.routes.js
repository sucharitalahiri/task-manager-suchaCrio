const express = require("express");
const router = express.Router();
const multer = require("multer");

const taskController = require("../controllers/task.controller");

// Multer config (memory storage for PDF upload)
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed!"), false);
    }
  },
});

// Routes

// Create Task (FormData + optional PDF)
router.post("/", upload.single("file"), taskController.createTask);

// Get All Tasks
router.get("/", taskController.getAllTasks);

// Get Task By ID
router.get("/:id", taskController.getTaskById);

// Update Task
router.put("/:id", taskController.updateTask);

// Delete Task
router.delete("/:id", taskController.deleteTask);

// Mark Task as DONE
router.patch("/:id/done", taskController.markTaskAsDone);

// Upload PDF File (separate upload)
router.post("/:id/file", upload.single("file"), taskController.uploadTaskFile);

// Download PDF File
router.get("/:id/file", taskController.downloadTaskFile);

module.exports = router;
