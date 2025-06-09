import menuschema from "../../../models/FoodMenuSchema.js"
import mongoose from "mongoose";

const deleteMenu=async(req,res)=>{
    try{
        
          if(req.user.role!=="Admin" && req.user.role!=="Chef"){
            return res.status(403).json({success:false,message:"Access Denied: Admins Only"})
        }

        const {id}=req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {return res.status(400).json({ success: false, message: "Invalid ID format" });}

        const deletemenu=await menuschema.findByIdAndDelete(id);

        if(!deletemenu){
            return res.status(404).json({success:false, message:"Menu Not Found"});
        }

        res.status(200).json({success:true,message:"Menu  Deleted Successfully"});
  
    }
    catch (error) {
    console.error("Error in Deleting:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export default deleteMenu;