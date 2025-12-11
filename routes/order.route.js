const {createOrder,getClientOrders,getAllOrders,getNewOrders,updateStatus,cancelOrderByAdmin,cancelOrderByClient} = require('../controllers/order.controller');
const express = require('express');
const router = express.Router();
const {authorize}=require('../middlewares/role.middleware');
const { authenticate } = require('../middlewares/auth.middleware'); 
const {statusTransition} = require('../middlewares/status.middleware');

router.post('/',authenticate,authorize('client'),createOrder);
router.get('/new',authenticate,authorize('admin'),getNewOrders);
router.get('/all',authenticate,authorize('admin'),getAllOrders);
router.get('/:userId',authenticate,authorize('client'),getClientOrders);
router.put('/:orderId',authenticate,authorize('admin'),statusTransition,updateStatus);
router.put('/cancelAdmin/:orderId',authenticate,authorize('admin'),cancelOrderByAdmin);
router.put('/cancelClient/:orderId',authenticate,authorize('client'),cancelOrderByClient);


module.exports=router;