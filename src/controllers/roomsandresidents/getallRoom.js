import Room from "../../models/room.js";
const getallRoom=async(req,res)=>{
   console.log(req.user);
    try{
        const { role } = req.user;
          if (role !== "Admin"&& role!=="Warden") {
        return res.status(403).json({ success: false, message: "Access Denied: Admins Only" });
        }
     let user = [];
      let branchName;
    if(role==="Admin"){
       branchName=req.body;
       user = await Room.find();
    }
    else{
      branchName=req.user.branchName;
      user = await Room.find({ branchName });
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