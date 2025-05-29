import Register from "../../models/Register.js";
import User from "../../models/User.js";
const getalluser=async(req,res)=>{
   console.log(req.user);
    try{
        if (req.user.role !== "Admin") {
        return res.status(403).json({ success: false, message: "Access Denied: Admins Only" });
        }
        const user=await Register.find();
        if(user.length==0){
           return  res.status(404).json({success:false, message:"No User Found "});
        }
        res.status(202).json({success:true,user});
    }
    catch(error){
        console.log("Error Fetching the User",error);
        res.status(500).json({success:false, message:"Internal Server Error"});
        
    }
};
export default getalluser;