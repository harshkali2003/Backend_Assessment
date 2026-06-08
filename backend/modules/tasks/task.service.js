const Task = require("./task.model");

const AppError = require("../../common/error/global.error");

exports.createTaskService = async (title, description, userId) => {
  const existingTask = await Task.findOne({ title });
  if (existingTask) {
    throw new AppError("Title already exists", 400);
  }

  const task = await Task.create({
    title,
    description,
    createdBy: userId,
  });

  return task;
};

exports.getAllTaskService = async (filter, skip, limitNum) => {
  const tasks = await Task.find(filter)
    .skip(skip)
    .limit(limitNum)
    .sort({ createdAt: -1 });

  if (tasks.length === 0) {
    throw new AppError("No task found", 404);
  }

  const count = await Task.countDocuments(filter);

  return { tasks, count };
};

exports.getSingleTaskService = async (id, userId) => {
  const task = await Task.findOne({
    _id: id,
    createdBy: userId,
  });

  if (!task) {
    throw new AppError("No task found", 404);
  }

  return task;
};

exports.updateTaskService = async (updatedData, id, userId) => {
  const task = await Task.findOneAndUpdate(
    {
      _id: id,
      createdBy: userId,
    },
    {
      $set: updatedData,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!task) {
    throw new AppError("No task found", 404);
  }

  return task;
};

exports.deleteTaskService = async (id, userId) => {
  const task = await Task.findOneAndDelete({
    _id: id,
    createdBy: userId,
  });

  if (!task) {
    throw new AppError("No task found", 404);
  }

  return task;
};
