import menuschema from "../../models/FoodMenuSchema.js";
import User from "../../models/User.js";

const getMenu=async(req,res) => {
    try{

        if (req.user.role !== "Admin" && req.user.role !=="Chef") {
      return res.status(403).json({ success: false, message: "Access Denied: Admins Only" });
    }
        const getmenu=await menuschema.find();
        

        if(getmenu.length==0){ return  res.status(404).json({success:false,message:"No Records Found "});}

        res.status(200).json({success:true,message:"successfully Fetched the data",data:getmenu});

    }
    catch(error){
        console.log(error);
        res.status(500).json({success:false,message:"Internal Server Error",error});
    }
}; 
export default getMenu;