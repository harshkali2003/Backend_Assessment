const mongoose = require("mongoose")
const userData = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        lowercase : true,
    },
    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        lowercase : true,
    },
    password : {
        type : String,
        required : true,
    },
    role : {
        type : String,
        enum : ["ADMIN" , "USER"],
        default : "USER",
    }
} , {timestamps : true})

module.exports = mongoose.model("Users" , userData , "Users")