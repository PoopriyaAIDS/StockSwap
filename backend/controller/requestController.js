const PurchaseRequest = require("../model/purchaserequest");
const addPurchaseRequest = async(req, res) => {
    try{
        const {productName, quantity, price} = req.body;
if(!productName || !quantity || !price){
    return res.status(400).json({
        success: false,
        message: "Fill all the fields"
    });
}
const data = new PurchaseRequest({
    productName,
    quantity,
    price
});
await data.save();
res.status(200).json({
    success: true,
    message: "Purchase request added successfully",
    data: data
});
}catch(error){
    res.status(500).json({
        success: false,
        message: "Purchase request failed",
        data: error
    });
}
};
module.exports = {addPurchaseRequest};