const jwt=require('jsonwebtoken');
async function isAuth(req,res,next) {
    try{
        let {token}=res.cookies;
        if(!token){
            res.status(400).json({
                message:"Token not found"
            })
        }
        let verifyToken=await jwt.verify(token,process.env.JWT_SECRET);
        if(!verifyToken){
            return res.status(400).json({
                message:"User doesn't have valid token"
            })
        }
        req.userId=verifyToken.userId;
        next();
    }
    catch(err){
        return res.status(500).json({
            message:`siAuth error ${err}`
        })
    }
}
module.exports=isAuth;