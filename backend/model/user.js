const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    businessName: {
        type: String,
        required:true,
        trim:true,
        minlength:[3, "Name must contain 3 or more chars"]
    },
    ownerName:{
        type:String,
        required:true,
        trim:true,
        minlength:[3, "Name must contain 3 or more character"]
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true
    } ,
    phone: {
        type:Number,
        required:true,
        match:[/^[0-9]{10}$/,"Number must contain only 10 digits"]
    },
    password: {
        type:String,
        required:true,
        min:[8,"Password must contain atleast 8 char"]
    },
    address: {
        type:String,
        required:true,
        trim:true,
        minlength:[10, "Address must contain 10 or more character"]
    },
    role: {
        type: String,
        default: "user"
    },
    profilePhotoKey: {
    type: String,
    default: null
}
    
})
module.exports = mongoose.model("user", userSchema);