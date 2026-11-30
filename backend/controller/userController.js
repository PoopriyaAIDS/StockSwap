const user = require("../model/user");
const registerUser = async(req, res) => {
    try {
        const {businessName, ownerName, email, phone, password, address} = req.body
        if(!businessName || !ownerName || !email || !phone || !password || !address){
            return res.status(400).json({
                success: false,
                message: "Fill all the fields"
            })
        }
        const existingUser = await user.findOne({email})
        if(existingUser){
            return res.status(409).json({
                success: false,
                message: "User already exists"
            })
        }
        const data = new user({
            businessName,
            ownerName,
            email,
            phone,
            password,
            address
        })
        await data.save()
        res.status(200).json({
            success: true,
            message: "data saved successfully",
            data: data
        })
    }catch(error){
        res.status(500).json({
        success: false,
        message: "Registration failed",
        data: error

    })
}
}
module.exports = {registerUser}