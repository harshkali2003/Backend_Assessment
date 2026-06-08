const AppError = require("../../common/error/global.error");
const mongoose = require("mongoose")

const { registrationService, loginService, getInfoService } = require("./user.service")

exports.registerController = async (req , resp , next) => {
    try{
        const {name , email , password} = req.body;
        if(!name || !email || !password){
            throw new AppError("All fields are required" , 400)
        }

        const user = await registrationService(name , email , password)

        return resp.status(201).json({
            success : true,
            message : "User registered",
            data : user,
        })
    } catch(err){
        return next(err)
    }
}

exports.loginController = async (req , resp , next) => {
    try{
        const { email , password} = req.body;
        if(!email || !password){
            throw new AppError("All fields are required" , 400)
        }

        const token = await loginService(email , password)

        return resp.status(200).json({
            success : true,
            message : "User logged-in",
            token : token,
        })
    } catch(err){
        return next(err)
    }
}

exports.getInfoController = async (req , resp , next) => {
    try{
        const token = req.headers.authorization.split(" ")[1]
        if(!token){
            throw new AppError("Token required" , 400)
        }

        const user = await getInfoService(token)

        return resp.status(200).json({
            success : true,
            message : "User info fetched",
            data : user,
        })
    } catch(err){
        return next(err)
    }
}

