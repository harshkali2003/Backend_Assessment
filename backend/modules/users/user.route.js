const express = require("express")
const router = express.Router()

const User = require("./user.controller")

router.post("/api/v1/auth/register" , User.registerController)

router.post("/api/v1/auth/login" , User.loginController)

router.get("/api/v1/auth/me" , User.getInfoController)

module.exports = router;