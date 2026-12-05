const express = require("express");
const router = express.Router();
const TaskController = require("../Controller/taskController");
router.route("/").get(TaskController.getAllTasks).post(TaskController.addTask);
router
  .route("/:id")
  .get(TaskController.getTask)
  .patch(TaskController.updateTask)
  .delete(TaskController.deleteTask);
module.exports = router;
