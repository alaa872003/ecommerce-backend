const AppError = require('../utilities/app-error.util');
const Order = require('../models/order.model');
const allowedTransitions = {
  pending: ['processing'],
  processing: ['shipping'],
  shipping: ['delivered', 'refused', 'returned'],
  delivered: ['refunded'],
  refused: [],
  returned: [],
  refunded: []
};

exports.statusTransition = async(req,res,next)=>{
    const {orderId} = req.params;
    const {newStatus} = req.body;
    const order = await Order.findById(orderId);
    if(!order) return next(new AppError('Order not found',404));
    const currentStatus = order.status;
    const allowedStatus = allowedTransitions[currentStatus];
    if(!allowedStatus.includes(newStatus)){
        return next(new AppError(`Cannot change status from ${currentStatus} to ${newStatus}`,400));
    }
      req.order=order;
    //   console.log(req.order);
      
      next();
}

