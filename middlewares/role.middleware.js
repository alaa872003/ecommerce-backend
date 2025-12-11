const AppError = require('../utilities/app-error.util');
exports.authorize=(...allowedRole)=>{
    return (req,res,next)=>{
        const role = req.user.role;
        if(allowedRole.includes(role)){
            return next();
        }
        return next(new AppError(`error, access denied`,403));
    }
};