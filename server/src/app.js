const express=require('express');
const userModel=require('./models/user.model');
const authRouter = require('./routes/auth.route');
const cookieParser=require('cookie-parser');
const cors=require('cors');
const app=express();
app.use(express.json());
app.use('/api/auth',authRouter);
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
    methods:["GET","POST","PUT","DELETE","OPTIONS"]
}));
module.exports=app;