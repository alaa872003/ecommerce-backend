const mongoose = require('mongoose');
const cartItemSchema=mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    quantity:{
        type:Number,
        default:1
    },
    subTotalPrice:Number
},{_id:false});

// module.exports=mongoose.model('CartItem',cartItemSchema);
module.exports=cartItemSchema;
