const Task = require("../Modules/tourModel");
const { catchAsync } = require("../Utlis/catchAsyncFun");
exports.getAllTasks = catchAsync(async (req, res) => {
  const tasks = await Task.find();
  res.status(200).json({
    message: "Success",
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

exports.UpdateTask = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { name, value } = req.body;
  if (!name || !value || !id) {
    return res.status(400).json({
      message: "please enter a new name and a new value for the Task!",
    });
  }
  await Task.findByIdAndUpdate(
    id,
    { name, value },
    { name, value },
    { new: true, runValidators: true },
  );
  res.status(200).json({
    message: "success",
  });
});
