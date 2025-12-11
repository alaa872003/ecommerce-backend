const mongoose = require('mongoose');
const orderItemSchema=mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    quantity:{
        type:Number,
        default:1
    },
    productPrice:{
        type:Number,
        required:true
    },
    subTotalPrice:{
        type:Number
    }
},{_id:false});

// module.exports=mongoose.model('CartItem',cartItemSchema);
module.exports=orderItemSchema;
