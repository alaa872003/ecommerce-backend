const Product = require('../models/product.model');
const catchAsync = require('../utilities/catch-async.util');
const User = require('../models/user.model');
const Testimony = require('../models/testimony.model');
const AppError = require('../utilities/app-error.util');

exports.addTestimony = catchAsync(async(req,res,next)=>{
    const {userId,review} = req.body;
    if (!userId) return next(new AppError('User isnot found', 400));
    const testimony =await Testimony.create({user:userId,review:review});
    res.status(201).json({message:'testimony is added ',data:testimony});

});

exports.approveTestimony = catchAsync(async(req,res,next)=>{
    const {testimonyId} = req.params;
    
    const testimony = await Testimony.findById(testimonyId);
    console.log(testimony);
    if (!testimony) return next(new AppError('testimony isnot found', 400));

    if(testimony && testimony.isApproved===false){
        testimony.isApproved=true;
            console.log("after Approved:",testimony);

        await testimony.save();
        return res.status(200).json({message:'testimony is approved: ',data:testimony});

    }else if(testimony && testimony.isApproved===true){
        
        return res.status(200).json({message:'testimony is aleady approved: ',data:testimony});
    }
    
});

exports.deleteTestimony = catchAsync(async(req,res,next)=>{
    const {testimonyId} = req.params;
    // console.log(testimonyId);
    
    const testimony = await Testimony.findById(testimonyId);
    console.log(testimony);
    
    if (!testimony || testimony.isDeleted===true) return next(new AppError('testimony isnot found', 400));
        testimony.isDeleted=true;
        console.log("after deleted",testimony);
        await testimony.save();
        return res.status(200).json({message:'testimony is deleted '});
    
});

exports.getClientTestimonies = catchAsync(async(req,res,next)=>{
    //    const {userId} = req.params;
        // if(!userId) next(new AppError('user not found',400));
        const testimonies = await Testimony.find({isDeleted:false,isApproved:true});
        res.status(200).json({message:`all testimonies :`,data:testimonies});

});

exports.getAllTestimonies = catchAsync(async(req,res,next)=>{
    const testimonies = await Testimony.find({isDeleted:false}).populate('user','-_id');
    res.status(200).json({message:`all users testimonies for all users `,data:testimonies});
});

exports.getNewTestimonies = catchAsync(async(req,res,next)=>{
    const testimonies = await Testimony.find({isDeleted:false,isApproved:false}).populate('user','-_id');
    res.status(200).json({message:`new testimonies for admin :`,data:testimonies});
});