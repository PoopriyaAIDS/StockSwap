const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const productRoutes = require("./routes/productRoutes")
const purchaseRequestRoutes = require("./routes/requestRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const app = express()
connectDB()
const allowedorigins = [
    "http://localhost:5173",
    "https://stock-swap-git-main-stock-swap.vercel.app/"
]
const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null, true)
        }if(allowedorigins.includes(origin)){
            callback(null, true);
        }else{
            callback(new Error ("Not allowed by CORS"))
        }
    },
    methods: ["GET", "PUT", "POST", "DELETE", "PATCH"],
    allowedHeaders : ["Content-type", "Authorization"]
}


app.use(cors(corsOptions))
app.use(express.json())
app.use(limiter)
app.use("/api/users",userRoutes)
app.use("/api/auth",authRoutes)
app.use("/api/products", productRoutes)
app.use("/api/purchase-requests", purchaseRequestRoutes);
app.use(errormiddleware)
app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})
app.listen(5000,() => {
    console.log("Server is running on port 5000")
})