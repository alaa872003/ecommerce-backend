const mongoose = require('mongoose');
const slugify = require('slugify');

const subCategorySchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    desc:{
        type:String,
    },
    slug:{
    type:String,
    unique:true,
  },
  category:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Category',
    required:true
  },
  isActive:{
    type:Boolean,
    default:true
  },
  isDeleted:{
    type:Boolean,
    default:false
  }

},{timestamps:true});

subCategorySchema.pre("save",async function(next){
  if(this.isModified('name')){
    let baseSlug = slugify(this.name,{
      lower:true,
      strict:true
    });
    let uniqueSlug = baseSlug;
    let counter=1;
    const SubCategory = this.constructor;
    while(await SubCategory.findOne({slug:uniqueSlug})){
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }
    this.slug = uniqueSlug;
  }
  next();
})
module.exports=mongoose.model('SubCategory',subCategorySchema);