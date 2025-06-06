import roomRent from "../../../../models/roomRent.js";


const getalluserRent=async(req,res)=>{
    try{
        const { role, branchName } = req.user;
        if(role!=="Admin"){
            return res.status(403).json({success:false,message:"Authorization requied,Admin only  Acess"});
        }
  
        const user=await roomRent.find({branchName});
        if(user.length==0){
            return res.status(403).json({success:true,message:"No user Found"});
        }
        res.status(200).json({success:true,message:"User Records Retrieved Successfully",dats:user});
    }
    catch(error){
        console.log(error);
        res.status(500).json({success:false,message:"Internal Server Error"});
    }
};
export default getalluserRent;