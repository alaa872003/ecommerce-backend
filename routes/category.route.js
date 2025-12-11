const {addCategory,getAllCategories,editCategory,deleteCategory} = require('../controllers/category.controller');
const express = require('express');
const router = express.Router();
const {authorize}=require('../middlewares/role.middleware');
const { authenticate } = require('../middlewares/auth.middleware'); 

router.post('/',authenticate,authorize('admin'),addCategory);
router.get('/',getAllCategories);
router.put('/:slug',authenticate,authorize('admin'),editCategory);
router.delete('/:slug',authenticate,authorize('admin'),deleteCategory);

module.exports=router;