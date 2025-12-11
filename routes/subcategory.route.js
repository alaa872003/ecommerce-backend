const {addSubCategory,getAllSubCategories,editSubCategory,deleteSubCategory,getSubCategoriesByCategory,getSubCategoriesById} = require('../controllers/subCategory.controller');
const express = require('express');
const router = express.Router();
const {authorize}=require('../middlewares/role.middleware');
const { authenticate } = require('../middlewares/auth.middleware');

router.post('/',authenticate,authorize('admin'),addSubCategory);
// router.post('/',addSubCategory);
router.put('/:slug',authenticate,authorize('admin'),editSubCategory);
router.get('/',getAllSubCategories);
router.get('/category/:slug',getSubCategoriesByCategory);
router.delete('/:slug',authenticate,authorize('admin'),deleteSubCategory);
router.get('/:id',getSubCategoriesById);


module.exports=router;