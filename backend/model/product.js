const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
    productName: String,
    quantity: Number,
    price: Number
})
module.exports = mongoose.model("Product", productSchema);