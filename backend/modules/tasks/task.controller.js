const AppError = require("../../common/error/global.error");
const {
  createTaskService,
  getAllTaskService,
  getSingleTaskService,
  updateTaskService,
  deleteTaskService,
} = require("./task.service");
const mongoose = require("mongoose");

exports.createTaskController = async (req, resp, next) => {
  try {
    const user = req?.user;
    if (!user) {
      throw new AppError("login first", 400);
    }

    const { title, description } = req.body;
    if (!title || !description) {
      throw new AppError("All fields are required", 400);
    }

    const task = await createTaskService(title, description, user._id);

    return resp.status(201).json({
      success: true,
      message: "Task created",
      data: task,
    });
  } catch (err) {
    return next(err);
  }
};

exports.getAllTaskController = async (req, resp, next) => {
  try {
    const { title, page = 1, limit = 10 } = req.query;

    const user = req?.user;

    if (!user) {
      throw new AppError("login first", 400);
    }

    const filter = {};

    if (user.role !== "ADMIN") {
      filter.createdBy = user._id;
    }

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, parseInt(limit) || 10);
    const skip = (pageNum - 1) * limitNum;

    if (title) filter.title = title;

    const { tasks, count } = await getAllTaskService(filter, skip, limitNum);

    return resp.status(200).json({
      success: true,
      message: "Tasks fetched",
      count: count,
      page: pageNum,
      data: tasks,
    });
  } catch (err) {
    return next(err);
  }
};
exports.getSingleTaskController = async (req, resp, next) => {
  try {
    const user = req?.user;
    if (!user) {
      throw new AppError("login first", 400);
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new AppError("Invalid ID", 400);
    }

    const task = await getSingleTaskService(id, user._id);

    return resp.status(200).json({
      success: true,
      message: "Task fetched",
      data: task,
    });
  } catch (err) {
    return next(err);
  }
};
exports.updateTaskController = async (req, resp, next) => {
  try {
    const user = req?.user;
    if (!user) {
      throw new AppError("login first", 400);
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new AppError("Invalid ID", 400);
    }

    const { title, description } = req.body;
    const filter = {};

    if (title) filter.title = title;
    if (description) filter.description = description;

    const task = await updateTaskService(filter, id, user._id);

    return resp.status(200).json({
      success: true,
      message: "Task updated",
      data: task,
    });
  } catch (err) {
    return next(err);
  }
};
exports.deleteTaskController = async (req, resp, next) => {
  try {
    const user = req?.user;
    if (!user) {
      throw new AppError("login first", 400);
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new AppError("Invalid ID", 400);
    }

    const task = await deleteTaskService(id, user._id);

    return resp.status(200).json({
      success: true,
      message: "Task deleted",
      data: task,
    });
  } catch (err) {
    return next(err);
  }
};
