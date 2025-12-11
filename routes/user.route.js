const express = require('express');
const router = express.Router();
const {addUser,editUser,getAllUsers,getUserById,deleteUser} = require('../controllers/user.controller');
const {authorize}=require('../middlewares/role.middleware');
const { authenticate } = require('../middlewares/auth.middleware');

router.get('/',authenticate,authorize('admin'),getAllUsers);
router.get('/:id',authenticate,authorize('client'),getUserById);
// router.get('/:email',authenticate,authorize('client'),getUserByEmail);
router.put('/:id',authenticate,authorize('client'),editUser);
router.delete('/:id',authenticate,authorize('client'),deleteUser);
// router.delete('/:email',authenticate,authorize('client'),deleteUser);
router.post('/',addUser('client'));
router.post('/addadmin',authenticate,authorize('admin'),addUser('admin'));


module.exports=router;