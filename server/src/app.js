const express=require('express');
const cors=require('cors');
const cookieParser=require('cookie-parser');
const userModel=require('./models/user.model');
const authRouter = require('./routes/auth.route');
const app=express();
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
    methods:["GET","POST","PUT","DELETE","OPTIONS"]
}));
app.use(express.json());
app.use(cookieParser());
app.use('/api/auth',authRouter);

module.exports=app;