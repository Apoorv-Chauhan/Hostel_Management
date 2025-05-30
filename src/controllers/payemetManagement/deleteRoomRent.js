import roomRent from "../../models/roomRent.js";
import User from "../../models/User.js";
const deleteRoomsRent= async(req,res)=>{
    try{

         if(req.user.role!=="Admin"){
            return res.status(403).json({success:false,message:"Authorization requied,Admin only  Acess"});
        }

        const {id} =req.params;

        const deletedata=await roomRent.findByIdAndDelete(id);

        if(!deletedata){
        return res.status(403).json({success:false,message:"User Record Not Found"});
        }
        
        res.status(200).json({success:true,message:"Successfully Deleted User Data"});

        }
    catch(error){
        console.log(error);
        res.status(500).json({success:false,message:"Internal Server Errror"});
    }
}
export default deleteRoomsRent;