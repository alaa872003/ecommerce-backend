const User=require('../models/user.model');
const AppError = require('../utilities/app-error.util');
const catchAsync = require('../utilities/catch-async.util');

exports.addUser=(role)=>{
    return catchAsync(
         async(req,res)=>{
    const{name,email,password,phone}=req.body;
        const existing=await User.findOne({email});
            if(existing && existing.isAccountDeleted===true){
                existing.isAccountDeleted=false;
                await existing.save();
                return res.status(201).json({message:'User Created',data:existing});
            }
        const user=await User.create({name,email,password,phone,role});
        res.status(201).json({message:'add new user', data:user});
})};

exports.getAllUsers=catchAsync(async(req,res)=>{
    const users=await User.find({isAccountDeleted:false});
    //     if (users.length===0) {
    //     return res.status(404).json({ message: "no users found" });
    // }
    res.status(200).json({message:'all users:',data:users});
})

exports.editUser=catchAsync(async(req,res,next)=>{
    const id = req.params.id;
    const {name,email,password,phone}=req.body;
    // const {newName,newEmail,newPassword,newPhone}=req.body;
    const user = await User.findById(id);
    if(!user || user.isAccountDeleted===true){
        // res.status(400).json({ message: "user isn't found"});
        return next(new AppError('user isnot found',400));
    }

  console.log("old email:", user.email);
console.log("new email:", email);
console.log("same?", email === user.email);
  console.log("old password:", user.password);
console.log("new password:", password);
console.log("same?", password === user.password);


    if (email !== user.email) {
      const emailExists = await User.findOne({ email: email });

      if (emailExists && !emailExists._id.equals(user._id)) {
        return next(new AppError("Email already in use", 400));
      }

      user.email = email;
    
  }

    if(name) user.name=name;
    // if(newEmail) user.email=newEmail; 
    if(password) user.password = password;
    if(phone) user.phone = phone;
    await user.save();
    res.status(200).json({ message: "user updated",data:user });
}
)

exports.getUserById=catchAsync(async(req,res,next)=>{
    const id =req.params.id;
    const user = await User.findById(id);
    if(!user || user.isAccountDeleted===true){
        return next(new AppError('user isnot found',400));

    }
    res.status(200).json({message:'User data',data:user});
})

exports.deleteUser=catchAsync(async(req,res)=>{
    const id = req.params.id;
    const user = await User.findById(id);
    if(!user || user.isAccountDeleted===true){
        // res.status(400).json({ message: "user isn't found"});
        new AppError('user isnot found',400);
    }
    user.isAccountDeleted=true;
    await user.save();
    res.status(200).json({message:'User deleted'});


})
