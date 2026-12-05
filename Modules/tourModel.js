const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter a name of the Task"],
  },
  value: {
    type: String,
    required: [true, "Please enter a Value of the Task"],
  },
});

const Task = mongoose.model("Task", TaskSchema);

module.exports = Task;
