import { validate } from "uuid";
import Register from "../../models/Register.js";
import User from "../../models/User.js";
const updateuser=async(req,res)=>{
    try{
        
        if (req.user.role !== "Admin") {
        return res.status(403).json({ success: false, message: "Access Denied: Admins Only" });
        }

        const {id}=req.params;
        const{
            branchName,
            DateOfJoining,
            RoomNo,
            BillNo,
            Name,
            DateOfBirth,
            MobileNo,
            SameAsWhatsapp,
            Whatsapp,
            Email,
            PermanentAddress,
            AddharNumber,
            FoodType,
            RoomType,
            BedType,
            Parking,
            vechileNo,
        }=req.body;

    

        const updateuser=await Register.findByIdAndUpdate(
            id,
            {
            branchName,
            DateOfJoining,
            RoomNo,
            BillNo,
            Name,
            DateOfBirth,
            MobileNo,
            SameAsWhatsapp,
            Whatsapp:SameAsWhatsapp ? MobileNo : Whatsapp,
            Email,
            PermanentAddress,
            AddharNumber,
            FoodType,
            RoomType,
            BedType,
            Parking,
            vechileNo,
            },{
                new:true,
                runValidators:true
            
        });
        if(!updateuser){
            return res.status(404).json({success:false, message:"User Not Found"});
        }
        res.status(200).json({success:true,message:"User Data Updated Successfully"});
  
    }
    catch (error) {
    console.error("Error in Updating:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export default updateuser;