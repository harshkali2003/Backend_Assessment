const AppError = require("../error/global.error")

function accessControl(...allowedRoles){
    return (req , resp , next) => {
        const user = req?.user;

        if(!user || !user?.role){
            return next(new AppError("login first" , 400))
        }

        if(!allowedRoles.includes(user?.role)){
            return next(new AppError("You are not authorized" , 403))
        }

        next()
    }
}

module.exports = accessControl;