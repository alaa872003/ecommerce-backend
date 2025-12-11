const Order = require('../models/order.model');
const mongoose = require('mongoose');

exports.getSalesReport = async(req,res)=>{
    const {startDate,endDate} = req.query;
    const matchStage = {};
    if(startDate && endDate){
        console.log(startDate,endDate);
        
        matchStage.orderedAt={};
        matchStage.orderedAt.$gte= new Date(startDate);
        matchStage.orderedAt.$lte = new Date(endDate);
        
        const summary = await Order.aggregate([
            {$match:matchStage},
            {
                $lookup:{
                    from:'users',
                    localField:'user',
                    foreignField:'_id',
                    as:'user'
                }
            },
            {
                $unwind:'$user'
            },
            {
                $lookup:{
                    from:'products',
                    localField:'items.product',
                    foreignField:'_id',
                    as:'product'
                }
            },
            {
                $unwind:'$items'
            },
                { $unwind: "$product" },

            {
                $addFields:{
                    totalPrice:{$multiply:['$items.productPrice','$items.quantity']},
                    
                }
            },
            {
                $facet:{
                    overallStats:[
                        {
                            $group:{
                                _id:null,
                                totalSalesAmount:{$sum:'$totalPrice'},
                                totalQuantitySold:{$sum:'$items.quantity'},
                                totalOrders:{$sum:1},
                                
                            }
                        }
                    ],
                    topProducts:[
                    {
                     
                          $group:{
                            _id:'$product._id',
                            name:{$first:'$product.name'},
                            revenue:{$sum:'$totalPrice'},
                            quantitySold:{$sum:'$items.quantity'},
                        }
                    },{
                        $sort:{revenue:-1}},{$limit:5}
                    ],
                    topUsers:[{

                        $group:{
                            _id:'$user._id',
                            name:{$first:'$user.name'},
                            email:{$first:'$user.email'},
                            totalSpend:{$sum:'$totalPrice'},
                            totalQuantity:{$sum:'$items.quantity'},
                            totalOrders:{$sum:1}
                        }
                    },{$sort:{totalSpend:-1}},{$limit:5}
                    ],
                    monthlySales:[
                        {
                            $group:{
                                _id:{
                                    year:{$year:'$orderedAt'},
                                    month:{$month:'$orderedAt'},
                                },
                                totalRevenue:{$sum:'$totalPrice'},
                                totalQuantity:{$sum:'$items.quantity'},
                            }
                        },
                        {$sort:{'_id.year':1,'_id.month':1}}
                    ]
                }

            }
        ]);

        return res.status(200).json({message:`sales report from ${startDate}, to ${endDate}`,data:summary});
    }
        res.status(404).json({message:'error, start date or end date not found'});
} 