const Category = require('../models/category.model');
const catchAsync = require('../utilities/catch-async.util');
const AppError = require('../utilities/app-error.util');
exports.addCategory = catchAsync(async(req,res)=>{
    const {name,desc}=req.body;
    const existing=await Category.findOne({name});
    if(existing&&existing.isDeleted){
        existing.isDeleted=false;
        await existing.save();
        return res.status(201).json({message:'Category Created',data:existing});
    }
      if (existing) {
    return next(new AppError("Category already exists", 400));
  }
    const category= await Category.create({name,desc});
    res.status(201).json({message:'Category Created',data:category});
})


exports.getAllCategories=catchAsync( async(req,res)=>{
        const categories=await Category.find({isDeleted:false});
        if (categories.length===0) {
            return res.status(404).json({ message: "no Categories found" });
        }
        res.status(200).json({message:'all Categories',data:categories});
})

exports.deleteCategory=catchAsync( async(req,res)=>{
    const slug =req.params.slug;
    // const id =req.params.id;
    // const category=await Category.findById(id);
    const category=await Category.findOne({slug});
    if(!category || category.isDeleted===true){
        return res.status(404).json({ message: "category not found" });
    }
        category.isDeleted=true;
        await category.save();
        res.status(200).json({ message: "category deleted",data:category });
    
})


exports.editCategory=catchAsync( async(req,res)=>{
    // const id =req.params.id;
    const slug =req.params.slug;
    const category = await Category.findOne({slug});
    if(!category || category.isDeleted===true){
        return res.status(404).json({ message: "category not found" }); 
    }
    const {newName,newDesc}=req.body;
    if(newName)category.name=newName;
    if(newDesc)category.desc=newDesc;

    await category.save();
    res.status(200).json({ message: "category updated",data:category });
})

