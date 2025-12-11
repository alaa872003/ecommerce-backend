const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const AppError = require('../utilities/app-error.util');
const catchAsync = require('../utilities/catch-async.util');

exports.authenticate =catchAsync(
     async(req,res,next)=>{
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({Message:'error , no token found'})
    }
    const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token , process.env.SECRET_KEY);
        const userId = decoded.id;
        const myUser = await User.findById(userId);
        if(myUser){
            req.user=myUser;
            return next();
        }
            next(new AppError(`invalid token`,401));
  
    })