import Room from "../../models/room.js";
const getallRoom=async(req,res)=>{
   console.log(req.user);
    try{
        const { role, branchName } = req.user;
          if (role !== "Admin"&& role!=="Warden") {
        return res.status(403).json({ success: false, message: "Access Denied: Admins Only" });
        }
     let user = [];
    if (role === "Warden") {
      user = await Room.find({ branchName });
    } else {
      user = await Room.find();
    }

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
export default getallRoom;