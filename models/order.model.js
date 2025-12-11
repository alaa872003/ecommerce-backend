const mongoose = require('mongoose');
const OrderItem = require('./orderItem.model');

const orderSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    items:[OrderItem],
    totalPrice:{
        type:Number,
    },
    status:{
        type:String,
        enum:['pending',//الاوردر اتطلب بس لسة الادمن موافقش
            'processing', //الادمن راجعه و بيجهزة
            'shipping', // راح لشركة الشحن
            'delivered',//الطلب وصل خلاص
            'refused',//العميل رفض يستلم الطلب
            'cancelledByClient',//فى الpending و الprocessing 
            'cancelledByAdmin', // الادمن عمل cancel لاسباب تقنيىة
            'refunded', //العميل استلم بس عايز يرجع المنتج
            'returned',// مشكلة فى الوصول للclient
        ],
        default:'pending'
    },
    isViewed:{ 
        type:Boolean,
        default:false
    },
    orderedAt:{
        type:Date,
        default:Date.now
    }
},{timestamps:true});

module.exports=mongoose.model('Order',orderSchema);