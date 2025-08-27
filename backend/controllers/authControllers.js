import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import UserModel from "../models/UserModel.js";
import Transporter from "../config/nodeMailer.js";
import {EMAIL_VERIFY_TEMPLATE , PASSWORD_RESET_TEMPLATE} from "../config/emailTemplates.js"

// REGISTER FUNCTION
// REGISTER FUNCTION
// REGISTER FUNCTION
export const register = async (req , res) => {
    const {name , email , password } = req.body;
    if(!name || !email || !password){
        return res.status(400).json({Success : false , message : 'يرجى إدخال االبيانات'})
    }
    

    try {
        const AlreadyUser = await UserModel.findOne({email});
        if(AlreadyUser) return res.status(409).json({Success : false , message : 'المستخدم موجود بالفعل'});

        const hashedPassword = await bcrypt.hash(password , 10);
        const user = new UserModel({name , email , password : hashedPassword});
        await user.save();

        const token = jwt.sign({id : user._id} , process.env.JWT_SECRET , {expiresIn : '2d'});
        res.cookie('token' , token , {
            httpOnly : true,
            secure : process.env.NODE_ENV === "production",
            sameSite : process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge : 7 * 24 * 60 * 60 * 1000
        })

        // SEND WELCOMING EMAIL TO NEW USER
        const mailOptions = {
            from : process.env.SENDER_EMAIL,
            to : email,
            subject : ' مرحبا بك في مشروع عبد الرحيم التدريبي',
            text : `هذا مشروعي أتدرب يفه على البرمجة و قد تم تسجيلك فيه بالبريد التالي : ${email}`
        }
         await Transporter.sendMail(mailOptions);


        //return res.status(201).json({Success : true});
        return res.status(201).json({
         Success : true,
         userData : { name: user.name, isAccountverifyed: user.isAccountverifyed }});

        
    } catch (error) {
       return res.status(500).json({ Success: false, message: error.message });
       
    }
}

// LOGIN FUNCTION
// LOGIN FUNCTION
// LOGIN FUNCTION
export const login = async (req , res) =>{
    const {email , password} = req.body;
    if(!email || !password) return res.status(400).json({Success : false ,  message : 'يرجى إدخال البيانات'});

    try {

        const user = await UserModel.findOne({email});
        if(!user) return res.status(404).json({Success : false ,  message : 'البريد الإلكتروني غير صحيح'});

        const isMatch = await bcrypt.compare(password , user.password);
        if(!isMatch) return res.status(401).json({Success : false ,  message : 'كلمة السر غير صحيحة'});

         const token = jwt.sign({id : user._id} , process.env.JWT_SECRET , {expiresIn : '2d'});

        res.cookie('token' , token , {
            httpOnly : true,
            secure : process.env.NODE_ENV === "production",
            sameSite : process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge :7 * 24 * 60 * 60 * 1000
        })

        //return res.status(200).json({Success : true});
        return res.status(200).json({
        Success : true,
        userData : { name: user.name, isAccountverifyed: user.isAccountverifyed }});



    } catch (error) {
        return  res.json({Success : false , message : error.message});
    }
    
}

// LOGOUT FUNCTION
// LOGOUT FUNCTION
// LOGOUT FUNCTION
export const logout = async (req , res) =>{
    try {
        
          res.clearCookie('token' , {
            httpOnly : true,
            secure : process.env.NODE_ENV === "production",
            sameSite : process.env.NODE_ENV === "production" ? "none" : "strict",
        })


        return  res.status(200).json({Success : true , message : "تم تسجيل الخروج"});

    } catch (error) {
        return  res.json({Success : false , message : error.message});
    }
}

// Send Verification OTP to the User
// Send Verification OTP to the User
// Send Verification OTP to the User
export const sendVerifyOtp = async (req , res) => {
    try {
        const userID = req.userID;
        if(!userID) return res.status(400).json({Success : false , message : "Missing usrID"});

        const user = await UserModel.findById(userID);
        if(!user) return res.status(404).json({Success : false , message : "User Not Found"});


        if(user.isAccountverifyed)  return  res.status(400).json({Success : false , message : "تم توثيق الحساب بالفعل"});

        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000 ;
        await user.save();

        // Send The Verification OTP Email
        const mailOptions = {
            from : process.env.SENDER_EMAIL,
            to : user.email,
            subject : 'رمز توثيق الحساب',
            //text : `رمز التحقق الخاص بك هو : ${otp} `,
            html: EMAIL_VERIFY_TEMPLATE.replace("{{otp}}" , otp).replace("{{email}}", user.email)
        }

         await Transporter.sendMail(mailOptions);


        return res.status(200).json({Success : true ,  message : "تم إرسال رمز التوثيق للبريد"});
        

    } catch (error) {
        return  res.json({Success : false , message : error.message});
    }
}

   // Verify The Email of User
   // Verify The Email of User
   // Verify The Email of User
   export const verifyEmail = async (req , res) => {
    const {otp} = req.body;
    const userID = req.userID; 
    if(!userID || !otp) return res.status(400).json({Success : false , message : "Missing Details"});

    try {
        
        const user = await UserModel.findById(userID);
        if(!user) return res.status(404).json({Success : false ,  message : 'User Not Found'});

        if(user.verifyOtp === '' || user.verifyOtp !== otp) return  res.status(400).json({Success : false , message : 'Invalid OTP'});
        if(user.verifyOtpExpireAt < Date.now()) return  res.status(400).json({Success : false , message : 'The OTP is Already Expired'});

        user.isAccountverifyed = true;
        user.verifyOtp = '';
        user.verifyOtpExpireAt = 0;
        await user.save();

        return  res.status(200).json({Success : true , message : 'تم توثيق الحساب '});

    } catch (error) {
        return  res.json({Success : false , message : error.message});
    }
   }

   // Check if The Account is Authenticated
   // Check if The Account is Authenticated
   // Check if The Account is Authenticated
   export const isAuthenticated = async (req , res) => {
    try {
        res.status(200).json({Success : true });
    } catch (error) {
         return  res.json({Success : false , message : error.message});
    }
   }

   // SEND THE RESET PASSWORD OTP EMAIL
   // SEND THE RESET PASSWORD OTP EMAIL
   // SEND THE RESET PASSWORD OTP EMAIL
   export const sendResetOtp = async (req , res) => {
    const {email} = req.body;
    if(!email) return res.status(400).json({Success : false , message : 'يرجى إدخال البريد الإلكتروني'});

    try {
          const user = await UserModel.findOne({email});
          if(!user) return res.status(404).json({Success : false , message : 'الحساب غير موجود'});

         const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 10 * 60 * 1000 ;
        await user.save();

        // Send The Verification OTP Email
        const mailOptions = {
            from : process.env.SENDER_EMAIL,
            to : user.email,
            subject : 'رمز تجديد كلمة السر',
            //text : `رمز تجديد كلمة السر الخاصة بك هو : ${otp}`,
            html: PASSWORD_RESET_TEMPLATE.replace("{{otp}}" , otp).replace("{{email}}", user.email)
        }

         await Transporter.sendMail(mailOptions);

         return res.status(200).json({Success : true ,  message : "تم إرسال رمز التوثيق للبريد"});

    } catch (error) {
        return  res.json({Success : false , message : error.message});
    }
   }

   // RESET USER PASSWORD
   // RESET USER PASSWORD
   // RESET USER PASSWORD
   export const resetPassword = async (req , res) => {
    const {email , otp , newPassword} = req.body;
    if(!email || !otp || !newPassword) return res.status(400).json({Success : false , message :" missing details "});

    try {
        const user = await UserModel.findOne({email});
        if(!user) return res.status(404).json({Success : false , message :" User Not Found"});

        if(user.resetOtp === "" || user.resetOtp !== otp || user.resetOtpExpireAt < Date.now()) return res
        .status(400).json({Success : false , message :" Invalid OTP Or Expired"});

        const hashedPassword = await bcrypt.hash(newPassword , 10);
        user.password = hashedPassword;
        user.resetOtp = "";
        user.resetOtpExpireAt = 0;

        await user.save();

        return res.status(200).json({Success : true ,  message : "تم تغيير كلمة المرور بنجاح"});

    } catch (error) {
        return  res.json({Success : false , message : error.message});
    }
   }