const mongoose = require('mongoose');

const testmonySchema=mongoose.Schema({
user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User',
    required:true
},
review:{
    type:String,
    required:true
},
isApproved:{
    type:Boolean,
    default:false
},
isDeleted:{ 
    type: Boolean,
    default: false 
},
  createdAt:{ 
    type: Date, 
    default: Date.now 
},

},{timestamps:true});

module.exports=mongoose.model('Testmony',testmonySchema);