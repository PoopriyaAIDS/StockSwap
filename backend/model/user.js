const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    businessName: String,
    ownerName: String,
    email: String,
    phone: String,
    password: String,
    address: String
    
})
module.exports = mongoose.model("user", userSchema);