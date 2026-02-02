// const mongoose = require("mongoose");

// const taskSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true,
//     trim: true,
//   },

//   description: {
//     type: String,
//     required: true,
//   },

//   status: {
//     type: String,
//     enum: ["TODO", "DONE"],
//     default: "TODO",
//   },

//   linkedFile: {
//     type: Buffer,   // Blob storage
//     required: false,
//   },

//   createdOn: {
//     type: Date,
//     default: Date.now,
//     required: true,
//   },

//   deadline: {
//     type: Date,
//     required: true,
//   }
// });

// module.exports = mongoose.model("Task", taskSchema);


const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ["TODO", "DONE"], default: "TODO" },
    deadline: { type: Date, required: true },

    linkedFile: {
      type: Buffer,
    },
  },
  { timestamps: true }
);

const taskModel = mongoose.model("Task", taskSchema);

module.exports = taskModel;