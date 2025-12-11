const mongoose = require('mongoose');
const CartItem = require('./cartItem.model');

const cartSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    items:[CartItem],
    totalPrice:{
        type:Number,
        default:0
    }
},{timestamps:true});

module.exports=mongoose.model('Cart',cartSchema);
