const express = require("express")
const router = express.Router()

const Task = require("./task.controller")

const {verifyAccessToken} = require("../../common/middleware/auth.middleware")

router.post("/api/v1/tasks" , verifyAccessToken , Task.createTaskController)

router.get("/api/v1/tasks" , verifyAccessToken , Task.getAllTaskController)

router.get("/api/v1/tasks/:id" , verifyAccessToken , Task.getSingleTaskController)

router.patch("/api/v1/tasks/:id" , verifyAccessToken , Task.updateTaskController)

router.delete("/api/v1/tasks/:id" , verifyAccessToken , Task.deleteTaskController)

module.exports = router;