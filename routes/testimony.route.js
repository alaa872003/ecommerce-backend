const express =require('express');
const {addTestimony,getAllTestimonies,getClientTestimonies,getNewTestimonies,approveTestimony,deleteTestimony} = require('../controllers/testimony.controller');
const router = express.Router();
const {authorize}=require('../middlewares/role.middleware');
const { authenticate } = require('../middlewares/auth.middleware'); 

router.post('/',authenticate,authorize('client'),addTestimony);
router.get('/all',authenticate,authorize('admin'),getAllTestimonies);
router.get('/new',authenticate,authorize('admin'),getNewTestimonies);
router.get('/',getClientTestimonies);
router.put('/:testimonyId',authenticate,authorize('admin'),approveTestimony);
router.delete('/:testimonyId',authenticate,authorize('admin'),deleteTestimony);

module.exports=router;