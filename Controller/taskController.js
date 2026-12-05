const Task = require("../Modules/tourModel");
const { catchAsync } = require("../Utlis/catchAsyncFun");
exports.getAllTasks = catchAsync(async (req, res) => {
  const tasks = await Task.findOne();
  res.status(200).json({
    message: "Success",
    data: {
      data: tasks,
    },
  });
});

exports.addTask = catchAsync(async (req, res) => {
  const { name, value } = req.body;
  await Task.create({ name, value });
  if (!name || !value)
    return res.status(400).json({
      message: "Please provide name and value for the task",
    });
  res.status(201).json({
    message: "success",
  });
});

exports.UpdateTask = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { name, value } = req.body;
  if (!name || !value) {
    return res.status(400).json({
      message: "please enter a new name and a new value for the Task!",
    });
  }
  await Task.findByIdAndUpdate(id, { name, value });
  res.status(200).json({
    message: "success",
  });
});
