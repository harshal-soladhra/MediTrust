// create a server 
const express=require("express")
const cookieParser=require("cookie-parser")
const authRoutes=require("./routes/auth.routes")
const cors = require("cors");


// middlewares
const app= express();
app.use(cors({
    origin:["http://localhost:5173"],
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))
app.use(cookieParser())
app.use(express.json())


app.get("/",(req,res)=>{
    res.send("hello world")
})

app.use("/api/auth",authRoutes)

module.exports=app