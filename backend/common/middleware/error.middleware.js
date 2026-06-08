require("dotenv").config()

function errorHandler(err , req , resp , next){
    console.log(err);

    const message = err.message || "Internal server error"
    const statusCode = err.statusCode || 500
    const stack = `${statusCode}`.startsWith('4') ? "error" : "fail"
    
    return resp.status(statusCode).json({
        success : false,
        message : message,
        statusCode : statusCode,
        stack : stack,
        ...(process.env.NODE_ENV === "development" && {stack : err.stack})
    })
}

module.exports = errorHandler;