// const mongoose = require("mongoose");
// const taskRepository = require("../repositories/task.repositories");

// // Helper: Status rendering logic
// const computeTaskDisplayStatus = (task) => {
//   const now = new Date();
//   const deadline = new Date(task.deadline);

//   // If current time is before deadline
//   if (now <= deadline) {
//     return "In Progress";
//   }

//   // After deadline
//   if (task.status === "DONE") {
//     return "Achieved";
//   }

//   return "Failed";
// };

// // Create Task
// // const createTask = async (taskData) => {
// //   // Basic validation
// //   if (!taskData.title || !taskData.description || !taskData.deadline) {
// //     throw new Error("Title, description and deadline are required");
// //   }

// //   const task = await taskRepository.createTask(taskData);
// //   return task;
// // };
// const createTask = async (taskData) => {
//   const { title, description, deadline } = taskData;

//   if (!title || !description || !deadline) {
//     throw new Error("Title, description and deadline are required");
//   }

//   if (new Date(deadline) < new Date()) {
//     throw new Error("Deadline cannot be in the past");
//   }

//   return await taskRepository.createTask(taskData);
// };


// // Get All Tasks
// const getAllTasks = async () => {
//   const tasks = await taskRepository.getAllTasks();

//   // Add computed displayStatus for UI rendering
//   const enrichedTasks = tasks.map((task) => {
//     const taskObj = task.toObject();
//     return {
//       ...taskObj,
//       displayStatus: computeTaskDisplayStatus(taskObj),
//     };
//   });

//   return enrichedTasks;
// };

// // Get Task By ID
// const getTaskById = async (id) => {
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//   throw new Error("Invalid task ID");
// }
//   const task = await taskRepository.getTaskById(id);
//   if (!task) throw new Error("Task not found");

//   const taskObj = task.toObject();
//   return {
//     ...taskObj,
//     displayStatus: computeTaskDisplayStatus(taskObj),
//   };
// };

// // Update Task
// const updateTask = async (id, updateData) => {
//   const updatedTask = await taskRepository.updateTask(id, updateData);
//   if (!updatedTask) throw new Error("Task not found");

//   return updatedTask;
// };

// // Delete Task
// const deleteTask = async (id) => {
//   const deletedTask = await taskRepository.deleteTask(id);
//   if (!deletedTask) throw new Error("Task not found");

//   return deletedTask;
// };

// // Update Status (Mark as DONE)
// const markTaskAsDone = async (id) => {
//   const updatedTask = await taskRepository.updateTaskStatus(id, "DONE");
//   if (!updatedTask) throw new Error("Task not found");

//   return updatedTask;
// };

// // Upload PDF File
// const uploadTaskFile = async (id, fileBuffer) => {
//   if (!fileBuffer) throw new Error("File buffer is required");

//   const updatedTask = await taskRepository.saveTaskFile(id, fileBuffer);
//   if (!updatedTask) throw new Error("Task not found");

//   return updatedTask;
// };

// module.exports = {
//   createTask,
//   getAllTasks,
//   getTaskById,
//   updateTask,
//   deleteTask,
//   markTaskAsDone,
//   uploadTaskFile,
// };

const mongoose = require("mongoose");
const taskRepository = require("../repositories/task.repositories");

// Helper: Status rendering logic
const computeTaskDisplayStatus = (task) => {
  const now = new Date();
  const deadline = new Date(task.deadline);

  if (now <= deadline) {
    return "In Progress";
  }

  if (task.status === "DONE") {
    return "Achieved";
  }

  return "Failed";
};

// Create Task
const createTask = async (taskData) => {
  const { title, description, deadline } = taskData;

  if (!title || !description || !deadline) {
    throw new Error("Title, description and deadline are required");
  }

  if (new Date(deadline) < new Date()) {
    throw new Error("Deadline cannot be in the past");
  }

  return await taskRepository.createTask(taskData);
};

// Get All Tasks
const getAllTasks = async () => {
  const tasks = await taskRepository.getAllTasks();

  return tasks.map((task) => {
    const taskObj = task.toObject();
    return {
      ...taskObj,
      displayStatus: computeTaskDisplayStatus(taskObj),
    };
  });
};

// Get Task By ID
const getTaskById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid task ID");
  }

  const task = await taskRepository.getTaskById(id);
  if (!task) throw new Error("Task not found");

  const taskObj = task.toObject();
  return {
    ...taskObj,
    displayStatus: computeTaskDisplayStatus(taskObj),
  };
};

// Update Task
const updateTask = async (id, updateData) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid task ID");
  }

  if (updateData.deadline && new Date(updateData.deadline) < new Date()) {
    throw new Error("Deadline cannot be in the past");
  }

  const updatedTask = await taskRepository.updateTask(id, updateData);
  if (!updatedTask) throw new Error("Task not found");

  return updatedTask;
};

// Delete Task
const deleteTask = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid task ID");
  }

  const deletedTask = await taskRepository.deleteTask(id);
  if (!deletedTask) throw new Error("Task not found");

  return deletedTask;
};

// Mark Task as DONE
const markTaskAsDone = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid task ID");
  }

  const updatedTask = await taskRepository.updateTaskStatus(id, "DONE");
  if (!updatedTask) throw new Error("Task not found");

  return updatedTask;
};

// Upload PDF File
const uploadTaskFile = async (id, fileBuffer) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid task ID");
  }

  if (!fileBuffer) throw new Error("File buffer is required");

  const updatedTask = await taskRepository.saveTaskFile(id, fileBuffer);
  if (!updatedTask) throw new Error("Task not found");

  return updatedTask;
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  markTaskAsDone,
  uploadTaskFile,
};
