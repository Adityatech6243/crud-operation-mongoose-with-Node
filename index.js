const express= require("express")
const dotenv= require("dotenv");
const mongoose= require("mongoose");
const bodyParser = require("body-parser");




require('dotenv').config();
const route= require("./routes/userRoute.js");

const app=express();

app.use(express.json());
//app.use(bodyParser.json())
dotenv.config();
const PORT= process.env.PORT || 5000;
const MONGOURL=process.env.MONGO_URI;


mongoose.connect(MONGOURL) 
.then(()=>{
    console.log("mongodb connected succesfully");
    
})
.catch((err)=>{
    console.log(err)
})

app.use('/api/user', route);

app.get('/',(req,res)=>{
    res.send("server is working")
})

app.listen(PORT,()=>{
        console.log(`server is running on PORT ${PORT}`)
    })


app.get('/showUser')