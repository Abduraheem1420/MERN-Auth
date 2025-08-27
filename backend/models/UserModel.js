import jwt from "jsonwebtoken"; 
import mongoose, { Schema } from "mongoose";

const UserSchema = new mongoose.Schema({
    name : {type : String , require : true},
    email : {type : String , require : true , unique: true},
    password : {type : String , require : true },

    verifyOtp : {type : String , default : ''},
    verifyOtpExpireAt : {type : Number , default : 0 },

    isAccountverifyed : {type : Boolean , default : false},

    resetOtp : {type : String , default : ''},
    resetOtpExpireAt : {type : Number , default : 0 },
});

const UserModel = mongoose.model('user' , UserSchema);

export default UserModel;