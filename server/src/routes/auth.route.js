const express=require('express');
const authController=require('../controllers/auth.controller');
const authRouter=express.Router();
authRouter.post('/google',authController.googleAuth);
authRouter.get('/logout',authController.logOut);
module.exports=authRouter;