const express = require("express")
const router = express.Router();
const {addProduct, getProducts} = require("../controller/productController")
router.post("/add", addProduct);
router.get("/get", getProducts);
module.exports = router;