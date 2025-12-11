const express = require('express');
const{addProduct,getAllProduct,deleteProduct,editProduct,getProductBySlug,getBestsellerProducts,getRecentProduct,getRelatedProducts,getProductOfCategory,getProductOfSubCategory}=require('../controllers/product.controller')
const router =express.Router();
const{ upload }=require('../middlewares/upload.middleware');
const {authorize}=require('../middlewares/role.middleware');
const { authenticate } = require('../middlewares/auth.middleware');
router.post('/',authenticate,authorize('admin'),upload.single('img'),addProduct);
router.get('/',getAllProduct);
router.get('/bestseller',getBestsellerProducts);
router.get('/recent',getRecentProduct);
router.get('/:slug',getProductBySlug);
router.get('/related/:slug',getRelatedProducts);
router.delete('/:slug',authenticate,authorize('admin'),deleteProduct);
router.put('/:slug',authenticate,authorize('admin'),upload.single('img'),editProduct);
// router.get('/category/:categoryId', getProductOfCategory);
// router.get('/subcategory/:subCategoryId', getProductOfSubCategory);

module.exports=router;