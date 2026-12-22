const jwt=require('jsonwebtoken');
async function getToken(userId){
    const token=jwt.sign({
        id:userId
    },process.env.JWT_SECRET,{expiresIn:'7d'})
    return token;
}
module.exports=getToken;