const userModel=require('../models/user.model');
const getToken=require('../config/token');
const express=require('express');
async function googleAuth(req,res) {
    try{
    const {name,email}=req.body;
    let user=await userModel.findOne({email});
    if(!user){
        user=await userModel.create({
            name,
            email
        })
    }
    let token=getToken(user._id);
    res.cookie("token",token,{
        httpOnly:true,
        secure:false,
        samesite:"strict",
        maxAge:7*24*60*1000
    });
    res.status(200).json(user);
}catch(err){
    return res.status(500).json({
        message:`googleSignUp ${err}`
    })
}
}


async function logOut(req,res) {
    try{
        await res.clearCookie("token");
        res.status(200).json({
            message:"Logged out successfully"
        });
    }
    catch(err){
        return res.status(500).json({
        message:`Logout ${err}`
    })
    }
}
module.exports={googleAuth,logOut};