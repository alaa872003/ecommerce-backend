const express = require('express')
const {authenticate}=require('../middlewares/auth.middleware');
const {authorize}=require('../middlewares/role.middleware')
const {getSalesReport} =require('../controllers/sales.report.controller');
const router = express.Router();

router.get('/',authenticate,authorize('admin'),getSalesReport);

module.exports=router;