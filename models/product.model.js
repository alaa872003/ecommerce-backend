const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema=mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  desc:{
    type:String,
    required:true
  },
  price:{
    type:Number,
    required:true
  },
  imgURL:String,
  category:{
    type: mongoose.Schema.Types.ObjectId,
    ref:'Category',
    required:true
  },
  subCategory:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'SubCategory',
    required:true
  },
  rating:{
    type:Number,
    min:1,
    max:5
  },
  slug:{
    type:String,
    unique:true,
  },
  sku: {
    type: String,
    unique: true,
    required: true
    },
  isDeleted:{
    type:Boolean,
    default:false
  },
  isActive:{
    type:Boolean,
    default:true
  },
  stock:{
    type:Number
  },
  isInStock:{
    type:Boolean,
    default:true
  }

},{timestamps:true});


productSchema.pre("save",async function(next){
  if(this.isModified('name')){
    let baseSlug = slugify(this.name,{
      lower:true,
      strict:true
    });
    let uniqueSlug =baseSlug;
    let counter=1;
    const Product = this.constructor;
    while(await Product.findOne({slug:uniqueSlug})){
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }
    this.slug = uniqueSlug;
  }
  next();
})
module.exports=mongoose.model('Product',productSchema);