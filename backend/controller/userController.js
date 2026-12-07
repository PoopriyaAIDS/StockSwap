const user = require("../model/user");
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
const getuserbyId = async(req, res) => {
    try {
        const userdata = await user.findById(req.user.id).select("-password");
        res.status(200).json({
            success: true,
            message: "data fetched",
            data: userdata
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
const updateuserprofile = async(req, res, next) => {
    try{
        const {id, businessName, ownerName, email, phone, address} = req.body;
        const update ={}
        if(id === undefined){
            return res.status(400).json({
                success: false,
                message: "Need id to update"
            })
        }
        if(businessName !== undefined) update.businessName = businessName;
        if(ownerName !== undefined) update.ownerName = ownerName;
        if(email !== undefined) update.email = email;
        if(phone !== undefined) update.phone = phone;
        if(address !== undefined) update.address = address;
        if(Object.keys(update).length === 0){
            return res.status(400).json({
                success: true,
                message: "No new data to update"
            })
        }
        const updateduser = await user.findByIdAndUpdate(
            id,
            update,
            {
                new: true,
                runValidators: true
            }).select("-password")
            if(!updateduser){
                return res.status(404).json({
                    success: false,
                    message: "No user id found"
                })
            }
            res.status(200).json({
                success: true,
                message: "data updated",
                data: updateduser
            })
        
    }catch(error){
        next(error)
    }
}

module.exports = {getusers, getuserbyId, updateuserprofile};