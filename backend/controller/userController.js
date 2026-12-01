const user = require("../model/user");
const bcrypt = require("bcrypt");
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
            data: data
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
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        const validpassword = await bcrypt.compare(
            password, user.password
        )
        if(!validpassword){
            return res.status(400).json({
                success: false,
                message: "Password Incorrect"
            });
        }
        res.status(200).json({
            success: true,
            message: "login successfull",
            user: {
                id: user.id,
                businessName: user.businessName,
                ownerName: user.ownerName,
                email: user.email,
                phone: user.phone
            }
        });
    }catch(error){
        console.log(error)
            res.status(500).json({
                success: false,
                message: "Login failed"
            });
        }
    }

module.exports = {registerUser, loginUser, getusers};