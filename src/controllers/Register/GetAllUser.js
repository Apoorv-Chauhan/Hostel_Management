import Register from "../../models/Register.js";
const getalluser=async(req,res)=>{
   console.log(req.user);
    try{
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