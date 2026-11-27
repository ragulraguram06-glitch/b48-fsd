
const express =require("express")
const router =express.Router()

const productcontroller= require('../controllers/user.controller');

router.post('/',productcontroller.createproduct);
router.get('/',productcontroller.getallproducts);
router.put('/:id',productcontroller.updateprod);
router.delete('/:id',productcontroller.deleteproduct);


module.exports=router;