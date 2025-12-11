const catchAsync = require('../utilities/catch-async.util');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const AppError = require('../utilities/app-error.util');

const signToken=(user)=>{
    return jwt.sign(
        {id:user._id,role:user.role,name:user.name},
        process.env.SECRET_KEY,
        {expiresIn:process.env.JWT_EXPIRES_IN}
    );
}

exports.login=catchAsync( async(req,res,next)=>{
    const {email,password}=req.body;
    const myUser=await User.findOne({email});
    if(!myUser){
        return next(new AppError(`invalid email or password in ${req.originalUrl}`,404));        
    }
    
    const correctPassword = await myUser.correctPassword(password);
    if(!correctPassword){
        return next(new AppError(`invalid email or password in ${req.originalUrl}`,404));        
    }
    const token = signToken(myUser)
    res.status(200).json({message:`login successful`,data:token});
})