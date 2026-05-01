const Task = require("../models/Task");

const validateTitle = (title) => {
  if (typeof title !== "string" || title.trim().length === 0) {
    const error = new Error("Task title cannot be empty");
    error.statusCode = 400;
    throw error;
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, dueDate, category } = req.body;
    validateTitle(title);

    const task = await Task.create({
      title: title.trim(),
      description,
      dueDate,
      category
    });

    return res.status(201).json({ message: "Task created", data: task });
  } catch (error) {
    return next(error);
  }
};

const getTasks = async (_req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.status(200).json({ count: tasks.length, data: tasks });
  } catch (error) {
    return next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };

    if (Object.prototype.hasOwnProperty.call(payload, "title")) {
      validateTitle(payload.title);
      payload.title = payload.title.trim();
    }

    const task = await Task.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task updated", data: task });
  } catch (error) {
    return next(error);
  }
};

const markTaskComplete = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.completed) {
      return res.status(400).json({ message: "Task is already marked as completed" });
    }

    task.completed = true;
    await task.save();

    return res.status(200).json({ message: "Task marked as completed", data: task });
  } catch (error) {
    return next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task deleted" });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  markTaskComplete,
  deleteTask
};