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
