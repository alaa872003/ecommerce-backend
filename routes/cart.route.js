const {addToCart,increaseQuantity,decreaseQuantity,deleteCartItem,clearCart,getUserCart} = require('../controllers/cart.controller');
const express = require('express');
const router = express.Router();
const {authorize}=require('../middlewares/role.middleware');
const { authenticate } = require('../middlewares/auth.middleware'); 

router.post('/',authenticate,authorize('client'),addToCart);
router.put('/increase',authenticate,authorize('client'),increaseQuantity);
router.put('/decrease',authenticate,authorize('client'),decreaseQuantity);
router.delete('/',authenticate,authorize('client'),deleteCartItem);
router.delete('/clear/:userId',authenticate,authorize('client'),clearCart);
router.get('/:userId',authenticate,authorize('client'),getUserCart);


module.exports=router;