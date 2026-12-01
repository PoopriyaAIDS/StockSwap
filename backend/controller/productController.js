const Product = require("../model/product")
const addProduct = async(req, res) => {
    try{
        const {productName, quantity, price} = req.body
        if(!productName || !quantity || !price){
            return res.status(400).json({
                succes: false,
                message: "Fill all the fields"
            })
        }
        const data = new Product({
            productName,
            quantity,
            price
        })
        await data.save()
        res.status(200).json({
            success: true,
            message: "Product added successfully",
            data: data
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: "Product addition failed",
            data: error
        })
    }
}
const getProducts = async(req, res) => {
    try{
        const products = await Product.find()
        res.status(200).json({
            succes: true,
            message: "Products fetched successfully",
            data: products
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: "Failed to fetch",
            data: error
        })
    }
}
module.exports = {addProduct, getProducts}