const mongoose = require('mongoose');
const slugify = require('slugify');

const categorySchema=mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    desc:{
        type:String,
    },
    slug:{
    type:String,
    unique:true,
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

categorySchema.pre("save",async function(next){
  if(this.isModified('name')){
    let baseSlug = slugify(this.name,{
      lower:true,
      strict:true
    });
    let uniqueSlug =baseSlug;
    let counter=1;
    const Category = this.constructor;
    while(await Category.findOne({slug:uniqueSlug})){
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }
    this.slug = uniqueSlug;
  }
  next();
})
module.exports=mongoose.model('Category',categorySchema);