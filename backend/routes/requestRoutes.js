const express = require("express");
const router = express.Router();
const { addPurchaseRequest } = require("../controller/requestController");
router.post("/add", addPurchaseRequest);
module.exports = router;