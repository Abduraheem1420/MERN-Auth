import jwt from "jsonwebtoken";

const userAuth = (req , res , next) =>{
    const {token} = req.cookies;
    if(!token) return res.status(401).json({Success : false , message : 'غير مصرح بالدخول , يرجى تسجيل الدخول'});

    try {

        const tokenDecoded = jwt.verify(token , process.env.JWT_SECRET);
        if(!tokenDecoded.id) return res.status(401).json({Success : false , message : 'غير مصرح بالدخول , يرجى تسجيل الدخول'});
       // req.body.userID = tokenDecoded.id;
       req.userID = tokenDecoded.id;

        next();
        
    } catch (error) {
        return res.status(401).json({Success : false , message : error.message});
    }
}

export default userAuth;