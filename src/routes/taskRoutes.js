const express = require("express");
const {
  createTask,
  getTasks,
  updateTask,
  markTaskComplete,
  deleteTask
} = require("../controllers/taskController");

const router = express.Router();

router.post("/", createTask);
router.get("/", getTasks);
router.patch("/:id", updateTask);
router.patch("/:id/complete", markTaskComplete);
router.delete("/:id", deleteTask);

module.exports = router;