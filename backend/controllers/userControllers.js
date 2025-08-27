import UserModel from "../models/UserModel.js";

export const getUserData = async (req , res) => {
    try {
        //const {userID} = req.body;
        const userID = req.userID;
        const user = await UserModel.findById(userID);
        if(!user) return res.status(404).json({Success : false , message : "User Not Found"});

        return res.status(200).json({
            Success : true , 
            userData : {
                name : user.name,
                isAccountverifyed : user.isAccountverifyed
        }
    });

    } catch (error) {
        return res.json({Success : false , message : error.message});
    }
}