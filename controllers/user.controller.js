
const product = require ('../service/product.service');

const createproduct = async(req,res,next) =>{
   try{console.log("reqbody:",req.body)
     const Product =await product.createproduct(req.body)
     
      res.status(201).json({message:"product added"});
    
    }catch(err){
    next(err);
   }
}
const getallproducts = async (req,res,next) => {
    try{
   const getproduct = await product.getallProducts()
   res.status(200).json({data:getproduct})
    }catch(err){
next(err);
    }
}

const updateprod= async (req,res,next) => {
    try{

        const products = await product.updateproduct(req.params.id, req.body)
        if(!products){
            return res.status(404).json({message:"product not found"})
        }
        
        res.status(200).json({message:"updated"})
    }catch(err){
  next(err)
    }
    
}
const deleteproduct = async (req,res,next) => {
    try{

        const deleteprod = await product.deleteProduct(req.params.id)
        if(!deleteprod){
            return res.status(404).json({message:"not found"})
        }
        res.status(200).json({message:"sucessfully deleted"})
    }
    
    catch(err){
        next(err)
    }
}

module.exports= {createproduct,getallproducts,updateprod,deleteproduct}