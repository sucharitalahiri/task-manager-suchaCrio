const Task = require("../models/task.model");

// Create Task
const createTask = async (taskData) => {
  return await Task.create(taskData);
};

// Get All Tasks
const getAllTasks = async () => {
  return await Task.find().sort({ createdAt: -1 });
};

// Get Task By ID
const getTaskById = async (id) => {
  return await Task.findById(id);
};

// Update Task
const updateTask = async (id, updateData) => {
  return await Task.findByIdAndUpdate(id, updateData, { new: true });
};

// Delete Task
const deleteTask = async (id) => {
  return await Task.findByIdAndDelete(id);
};

// Update Status
const updateTaskStatus = async (id, status) => {
  return await Task.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  );
};

// Save File (PDF Blob)
const saveTaskFile = async (id, fileBuffer) => {
  return await Task.findByIdAndUpdate(
    id,
    { linkedFile: fileBuffer },
    { new: true }
  );
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  updateTaskStatus,
  saveTaskFile,
};
