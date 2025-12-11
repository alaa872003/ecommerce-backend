const Cart = require('../models/cart.model');
const Product = require('../models/product.model');
const User = require('../models/user.model');
const catchAsync = require('../utilities/catch-async.util');
const AppError = require('../utilities/app-error.util');

exports.addToCart = catchAsync(async(req,res,next)=>{
    const {userId,items} = req.body;
    if (!userId) return next(new AppError('User ID is required', 400));
    let cart =await Cart.findOne({user:userId});
      if (!cart) {
        cart = await Cart.create({ user: userId, items: [] });
    }
    if (!cart.items) cart.items = [];
    for(let item of items){
        const product =await Product.findById(item.product);
        console.log(product);
        if(!product){
           return next(new AppError('product isnot found',400));
        }
        console.log(cart);
        const quantity = item.quantity || 1;
        const cartItem = cart.items.find(i => i.product == product._id);
        if(cartItem){
            cartItem.quantity += quantity;
            cartItem.subTotalPrice = cartItem.quantity * product.price;
            console.log(cartItem.quantity);
            console.log(cartItem.subTotalPrice);
            
        }else{
            cart.items.push({
            product: product._id,
            quantity:quantity,
            subTotalPrice: product.price * item.quantity
            });           
        }
    }
    // cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.subTotalPrice || 0), 0);
            cart.totalPrice = cart.items.reduce((sum,item)=>sum+=item.subTotalPrice,0);
            console.log(cart.totalPrice);
            
    await cart.save();
    console.log(cart);
    return res.status(201).json({message:'add new product to cart', data:cart});
    
});

exports.deleteCartItem = catchAsync(async(req,res,next)=>{
    const {userId,productId} = req.body;
    console.log(productId);    
    if (!userId) return next(new AppError('User ID is required', 400));
    let cart =await Cart.findOne({user:userId});
    if (!cart) {
        return next(new AppError('User ID is required', 400));
    }
    console.log("product input :",productId);
    const items = cart.items.find(i =>i.product != productId);
    cart.items=items;
     const cartItem = cart.items.find(i => 
        i.product == productId);
    const product = await Product.findById(productId);
    cart.totalPrice = cart.items.reduce((sum,item)=>sum+=item.subTotalPrice,0);
    cart.items=cartItem;
    await cart.save();
    res.status(200).json({message:`deleted ${product.name}`,data:cart});


})

exports.increaseQuantity = catchAsync(async(req,res,next)=>{
    const {userId,productId} = req.body;
    if (!userId) return next(new AppError('User ID is required', 400));
    let cart =await Cart.findOne({user:userId});
      if (!cart) {
        return next(new AppError('User ID is required', 400));
    }
    const cartItem = cart.items.find(i => 
        i.product == productId);
    const product = await Product.findById(productId);
        if(cartItem){
            cartItem.quantity++;
            cartItem.subTotalPrice=cartItem.quantity*product.price;
            cart.totalPrice = cart.items.reduce((sum,item)=>sum+=item.subTotalPrice,0);
            console.log("totalPrice in cart:",cart.totalPrice);
        }
        await cart.save();
        return res.status(201).json({message:`add one more of ${product.name}`, data:cart});
    }
)


exports.decreaseQuantity = catchAsync(async(req,res,next)=>{
    const {userId,productId} = req.body;
    console.log(productId);
    if (!userId) return next(new AppError('User ID is required', 400));
    let cart =await Cart.findOne({user:userId});
      if (!cart) {
        return next(new AppError('User ID is required', 400));
    }
    const cartItem = cart.items.find(i => 
        i.product == productId);
        console.log(cartItem);
    const product = await Product.findById(productId);
        if(cartItem){
            cartItem.quantity--;
            cartItem.subTotalPrice=cartItem.quantity*product.price;
            cart.totalPrice = cart.items.reduce((sum,item)=>sum+=item.subTotalPrice,0);
            }
    await cart.save();
    return res.status(201).json({message:`remove one of ${product.name}`, data:cart});    }
)

exports.clearCart = catchAsync(async(req,res,next)=>{
    const {userId}=req.params;
    if(userId){
        const cart = await Cart.findOne({user:userId});
        cart.totalPrice=0;
        cart.items=[];
        await cart.save();
        res.status(200).json({message:`Cart Items is cleared`,data:cart});
    }

})

exports.getUserCart = catchAsync(async(req,res,next)=>{
    const{userId} = req.params;
        if(userId){
  const cart = await Cart.findOne({ user: userId }).populate('items.product', 'name price');

        const user = await User.findById(userId);
        res.status(200).json({message:`Cart information for ${user.name}`,data:cart});
    }
})

