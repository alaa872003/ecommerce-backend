const Cart = require('../models/cart.model');
const Order = require('../models/order.model');
const catchAsync = require('../utilities/catch-async.util');
const AppError = require('../utilities/app-error.util');

exports.createOrder = catchAsync(async(req,res,next)=>{
    const user = req.body.user;
    const cart = await Cart.findOne({user});
    if(!cart) next(new AppError('no items found',400));
    const order = await Order.create({ user: user, items: [] });
    order.items=[];
    const orderItems = cart.items;    
    for(let item of orderItems){
        order.items.push({
            product: item.product,
            quantity:item.quantity,
            subTotalPrice: item.subTotalPrice,
            productPrice:item.subTotalPrice/item.quantity
            });        
    }
    order.totalPrice = order.items.reduce((sum,item)=>sum+=item.subTotalPrice,0);
            console.log(order.totalPrice);
    await order.save();
    cart.items=[];
    cart.totalPrice=0;
    await cart.save();
    const address = req.body.address;
      if(address && address.fullAddress){
        // const user = await User.findById(userId);
        if(user){
            const newAddress = {
                fullAddress: req.body.address.fullAddress,
                isDefault: user.addresses.length === 0 
            };
            user.addresses.push(newAddress);
            await user.save();
        }
    }
    res.status(201).json({message:'Order is created', data:order});
});

exports.getClientOrders = catchAsync(async(req,res,next)=>{ 
        const {userId} = req.params;
        if(!userId) next(new AppError('user not found',400));
        const orders = await Order.find({isDeleted:false,user:userId}).populate("items.product");
        res.status(200).json({message:`all Orders`,data:orders});

});

exports.getAllOrders = catchAsync(async(req,res,next)=>{
     const orders = await Order.find().populate('user', 'email').populate('items.product','name price');
        res.status(200).json({message:`all Orders for all users `,data:orders});
});

exports.getNewOrders = catchAsync(async(req,res,next)=>{
     const orders = await Order.find({isViewed:false}).populate('user items.product','-_id');
        res.status(200).json({message:`new Orders for admin `,data:orders});
});

exports.updateStatus = catchAsync(async(req,res,next)=>{
    const order = req.order;
    const {newStatus} = req.body;
    order.status=newStatus;
    order.isViewed=true;
    await order.save();
    res.status(200).json({message:`updated Order`,data:order});
});

exports.cancelOrderByAdmin = catchAsync(async(req,res,next)=>{
    const {orderId} = req.params;
    const order = await Order.findById(orderId);
    const allowedStatus = ['pending','processing','shipping']
     if(allowedStatus.includes(order.status)){
        order.status='cancelledByAdmin';
    }else{
        return next(new AppError('Cannot cancel this order at its current status',400));
    } 
    await order.save();
    res.status(200).json({message:"Order cancelled by admin", data: order});
});

exports.cancelOrderByClient = catchAsync(async(req,res,next)=>{
    const {orderId} = req.params;
    const order = await Order.findById(orderId);
    const allowedStatus = ['pending','processing']
     if(allowedStatus.includes(order.status)){
        order.status='cancelledByClient';
    }else{
        return next(new AppError('Cannot cancel this order at its current status',400));
    } 
    await order.save();
    res.status(200).json({message:"Order cancelled by client", data: order});
});


