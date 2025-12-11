const Category = require('../models/category.model');
const SubCategory = require('../models/subCategory.model');
const catchAsync = require('../utilities/catch-async.util');
const AppError = require('../utilities/app-error.util');

exports.addSubCategory = catchAsync(async(req,res,next)=>{
    const {name,desc,categorySlug}=req.body;
    console.log(categorySlug);
      const category = await Category.findOne({slug:categorySlug});
        
    if (!category) {
        return next(new AppError("Category does not exist", 400));
    }

    const subcategory=await SubCategory.findOne({name,category});
    if(subcategory && subcategory.isDeleted===false){
        return next(new AppError("Subcategory already exists", 400));
        
    }
    if(subcategory && subcategory.isDeleted===true){
       subcategory.isDeleted = false;
        await subcategory.save();
        return res.status(201).json({
            message: "Subcategory created",
            data: subcategory
        });

    }

    const subCategory= await SubCategory.create({name,desc,category:category._id});
    res.status(201).json({message:'Subcategory Created',data:subCategory});
})


exports.getAllSubCategories=catchAsync( async(req,res)=>{
        const subCategories=await SubCategory.find({isDeleted:false}).populate('category','name desc -_id');
        if (subCategories.length===0) {
            return res.status(404).json({ message: "no subCategories found" });
        }
        res.status(200).json({message:'all subCategories',data:subCategories});
})

exports.deleteSubCategory=catchAsync( async(req,res)=>{
    const slug =req.params.slug;
    const subcategory=await SubCategory.findOne({slug});
    if(!subcategory || (subcategory && subcategory.isDeleted===true)){
        return res.status(404).json({ message: "subcategory not found" });
    }
        subcategory.isDeleted=true;
        await subcategory.save();
    res.status(200).json({ message: "subcategory deleted",data:subcategory });
    
})


exports.editSubCategory=catchAsync( async(req,res,next)=>{
    const slug =req.params.slug;
    const subCategory = await SubCategory.findOne({slug});
    if(!subCategory || subCategory.isDeleted){
        return res.status(404).json({ message: "subcategory not found" }); 
    }
    const {newName,newDesc,newCategorySlug}=req.body;

      if (newCategorySlug) {
    const category = await Category.findOne({newCategorySlug});
    if (!category || category.isDeleted) {
      return next(new AppError("Invalid categoryId", 400));
    }
  }
    if(newName)subCategory.name=newName;
    if(newDesc)subCategory.desc=newDesc;
    if(newCategorySlug)subCategory.category=newCategorySlug;

    await subCategory.save();
    res.status(200).json({ message: "subcategory updated",data:subCategory });
})

exports.getSubCategoriesByCategory=catchAsync(async(req,res)=>{
    const {slug} = req.params;
    const categoryExsist = await Category.findOne({slug : slug})
      if (!categoryExsist) {
    return res.status(404).json({ message: 'Category not found' });
  }
    const subcategoriesResult=await SubCategory.find({category:categoryExsist._id});
        res.status(200).json({ message: `subcategory of ${categoryExsist.name} `,data:subcategoriesResult });

})

exports.getSubCategoriesById=catchAsync(async(req,res)=>{
        const id =req.params.id;
    const subcategory = await SubCategory.findById(id);
    if(!subcategory || subcategory.isDeleted===true){
        return next(new AppError('subcategory isnot found',400));
    }
    res.status(200).json({message:'User data',data:subcategory});
})