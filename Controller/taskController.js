const Task = require("../Modules/tourModel");
const { catchAsync } = require("../Utlis/catchAsyncFun");
exports.getAllTasks = catchAsync(async (req, res) => {
  const tasks = await Task.find();
  res.status(200).json({
    message: "Success",
    results: tasks.length,
    data: {
      data: tasks,
    },
  });
});

exports.addTask = catchAsync(async (req, res) => {
  const { name, value } = req.body;
  if (!name || !value)
    return res.status(400).json({
      message: "Please provide name and value for the task",
    });
  await Task.create({ name, value });
  res.status(201).json({
    message: "success",
  });
});

exports.getTask = catchAsync(async (req, res) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task)
    return res.status(404).json({
      message: "we dont find any task for this id",
    });
  res.status(200).json({
    message: "Success",
    data: {
      data: task,
    },
  });
});

exports.updateTask = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { name, value } = req.body;
  if (!name || !value || !id) {
    return res.status(400).json({
      message: "please enter a new name and a new value for the Task!",
    });
  }
  const updatedTask = await Task.findByIdAndUpdate(
    id,
    { name, value },
    { new: true, runValidators: true },
  );

  if (!updatedTask) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.status(200).json({
    message: "success",
  });
});

exports.deleteTask = catchAsync(async (req, res) => {
  const { id } = req.params;
  const deletedTask = await Task.findByIdAndDelete(id);
  if (!id || !deletedTask) {
    return res.status(404).json({
      message: "please provide us an id",
    });
  }
  res.status(200).json({
    message: "Deleted!",
  });
});
