require("dotenv").config()
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const User = require("./user.model")

const {generateAccessToken} = require("../../common/middleware/auth.middleware")
const AppError = require("../../common/error/global.error")

exports.registrationService = async (name , email , password) => {
      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        throw new AppError("Email already exists", 400);
      }
    
      const hashedPassword = await bcrypt.hash(password, 10);
    
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
      });
    
      const result = user.toObject();
      delete result.password;
    
      return result;
}

exports.loginService = async (email , password) => {
      const existingEmail = await User.findOne({ email });
      if (!existingEmail) {
        throw new AppError("Invalid email", 400);
      }
    
      const matchedPassword = await bcrypt.compare(
        password,
        existingEmail.password,
      );
      if (!matchedPassword) {
        throw new AppError("Invalid password", 400);
      }
    
      const result = existingEmail.toObject();
      delete result.password;
    
      const accessToken = generateAccessToken(result);
    
      return accessToken;
}

exports.getInfoService = async (token) => {
    const isValid = jwt.verify(token , process.env.JWT_SECRET_KEY)

    const user = await User.findOne({email : isValid.email})
    if(!user){
      throw new AppError("User belonging to this token no longer exists" , 401)
    }

    return user;
}