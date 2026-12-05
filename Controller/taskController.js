const Task = require("../Modules/tourModel");

exports.getAllTasks = async (req, res) => {
  const tasks = await Task.findOne();
  res.status(200).json({
    message: "Success",
    data: {
      data: tasks,
    },
  });
};

exports.addTask = async (req, res) => {
  const { name, value } = req.body;
  await Task.create({ name, value });
  res.status(201).json({
    message: "success",
  });
};
