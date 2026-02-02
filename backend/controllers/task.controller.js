const taskService = require("../services/task.service");

// Create Task (FormData)
const createTask = async (req, res) => {
  try {
    const { title, description, deadline } = req.body;

    const taskData = {
      title,
      description,
      deadline,
    };

    // If PDF file exists
    if (req.file) {
      taskData.linkedFile = req.file.buffer;
    }

    const task = await taskService.createTask(taskData);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Tasks
const getAllTasks = async (req, res) => {
  try {
    const tasks = await taskService.getAllTasks();

    res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Task By ID
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await taskService.getTaskById(id);

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Task
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedTask = await taskService.updateTask(id, req.body);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await taskService.deleteTask(id);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// Mark Task as DONE
const markTaskAsDone = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedTask = await taskService.markTaskAsDone(id);

    res.status(200).json({
      success: true,
      message: "Task marked as DONE",
      data: updatedTask,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// Upload PDF File
const uploadTaskFile = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "PDF file is required",
      });
    }

    const updatedTask = await taskService.uploadTaskFile(id, req.file.buffer);

    res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      data: updatedTask,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Download PDF File
const downloadTaskFile = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await taskService.getTaskById(id);

    if (!task.linkedFile) {
      return res.status(404).json({
        success: false,
        message: "No file found for this task",
      });
    }

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=task-file.pdf",
    });

    res.send(task.linkedFile);
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  markTaskAsDone,
  uploadTaskFile,
  downloadTaskFile,
};
