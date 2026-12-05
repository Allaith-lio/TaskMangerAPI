const express = require("express");
const router = express.Router();
const TaskController = require("../Controller/taskController");
router.route("/").get(TaskController.getAllTasks).post(TaskController.addTask);
module.exports = router;
