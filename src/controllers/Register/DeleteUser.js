import Register from "../../models/Register.js";
import User from "../../models/User.js";
const deleteuser=async(req,res)=>{
    try{

        if (req.user.role !== "Admin") {
        return res.status(403).json({ success: false, message: "Access Denied: Admins Only" });
        }
        const {id}=req.params;

        const deleteuser=await Register.findByIdAndDelete(id);

        if(!deleteuser){
            return res.status(404).json({success:false, message:"User Not Found"});
        }

        res.status(200).json({success:true,message:"User Data Deleted Successfully"});
  
    }
    catch (error) {
    console.error("Error in Deleting:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export default deleteuser;