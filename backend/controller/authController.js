const user = require("../model/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
const dotenv= require("dotenv")
dotenv.config()
const registerUser = async(req, res) => {
    try {
        const {businessName, ownerName, email, phone, password, address} = req.body
       // if(!businessName || !ownerName || !email || !phone || !password || !address){
        //    return res.status(400).json({
         //       success: false,
         //       message: "Fill all the fields"
         //   })
      //  }
        const existingUser = await user.findOne({email})
        if(existingUser){
            return res.status(409).json({
                success: false,
                message: "User already exists"
            })
        }
        const hasedpassword = await bcrypt.hash(password, 10);
        const data = new user({
            businessName,
            ownerName,
            email,
            phone,
            password: hasedpassword,
            address
        })
        await data.save()
        res.status(200).json({
            success: true,
            message: "data saved successfully",
            data: {
                id: data._id,
                businessName: data.businessName,
                ownerName: data.ownerName,
                email: data.email,
                phone: data.phone,
                address: data.address,
                role: data.role
            }
        })
    }catch(error){
        if(error.name === "ValidationError"){
            return res.status(400).json({
                success: false,
                message: "Validation error",
                data: error.message
            });
        }
        if(error.code === 11000){
            return res.status(409).json({
                success: false,
                message: "Email exists"
            });
        }
        res.status(500).json({
        success: false,
        message: "Registration failed",
        data: error.message

    })
}
}
const getusers = async(req, res) => {
    try {
        const users = await user.find().select("-password");
        res.status(200).json({
            success:true,
            message: "data fetched",
            data: users
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
const loginUser = async(req, res) => {
    try {
        const {email, password} = req.body;
        const userdata = await user.findOne({email});
        if(!userdata){
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        const validpassword = await bcrypt.compare(
            password, userdata.password
        )
        if(!validpassword){
            return res.status(400).json({
                success: false,
                message: "Password Incorrect"
            });
        }
        const token = jwt.sign({
            id: userdata._id,
            role: userdata.role
        },
    process.env.JWT_SECRET,{
        expiresIn: "1d"
    })
        res.status(200).json({
            success: true,
            message: "login successfull",
            token: token,
            user: {
                id: userdata.id,
                businessName: userdata.businessName,
                ownerName: userdata.ownerName,
                email: userdata.email,
                phone: userdata.phone
            }
        });
    }catch(error){
        next(error)
        }
    }

module.exports = {registerUser, loginUser, getusers};