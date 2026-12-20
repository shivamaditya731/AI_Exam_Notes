const express=require('express');
const userModel=require('./models/user.model');
const app=express();
app.use(express.json());
app.post('/users',async (req,res)=>{
    const {name,email,credits,isCreditAvailable}=req.body;
    const user=userModel.create({
        name,
        email,
        credits,
        isCreditAvailable
    });
    res.status(200).json({
        message:"User created successfully"
    })
})
module.exports=app;