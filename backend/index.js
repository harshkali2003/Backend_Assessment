const express = require("express")
const cors = require("cors")

const app = express()

const connectDB = require("./config/db.config")
const User = require("./modules/users/user.route")
const Task = require("./modules/tasks/task.route")
const errorHandler = require("./common/middleware/error.middleware")

connectDB();

app.use(express.json())
app.use(cors({
    origin : ["http://localhost:5173"],
    methods : ["GET" , "POST" , "PUT" , "PATCH" , "DELETE"],
    credentials : true,
    optionsSuccessStatus : 200,
}))

app.use("/user" , User)
app.use("/task" , Task)

app.use(errorHandler)

app.listen(process.env.PORT , () => {
    console.log(`server is running at ${process.env.PORT}`)
})