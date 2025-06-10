
import Register from "../../models/Register.js";
const updateuser=async(req,res)=>{
    try{
          const { role } = req.user;
          if (role !== "Admin"&& role!=="Warden") {
        return res.status(403).json({ success: false, message: "Access Denied: Admins Only" });
        }

    let branchName;
    if(role==="Admin"){
       branchName=req.body.branchName;
    }
    else{
      branchName=req.user.branchName;
    }
        const {id}=req.params;
        const{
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
            vehicleNo,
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
            vehicleNo,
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