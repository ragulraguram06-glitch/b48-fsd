const Products = require("../models/products.model")


const createproduct = async (data) => {
    return await Products .create(data)
}
const getallProducts = async () => {
    return await Products.find();
}

const updateproduct = async (id,data) => {
    return await Products.findByIdAndUpdate(
    id,data,{new:true ,runvalidators:true}
);
}

const deleteProduct = async (id) => {
    return await Products.findByIdAndDelete(id);
}

module.exports = {
    createproduct, getallProducts,updateproduct,deleteProduct
}