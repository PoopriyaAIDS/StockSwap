const mongoose = require("mongoose");
const purchaseRequestSchema = new mongoose.Schema({
    productName: String,
    quantity: Number,
    price: Number
});
module.exports = mongoose.model("PurchaseRequest", purchaseRequestSchema);