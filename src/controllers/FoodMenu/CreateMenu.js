import menuschema from "../../../src/models/FoodMenuSchema.js"
import User from "../../models/User.js";

const createMenu=async(req,res) => {
    try{
        
        if(req.user.role !== "Admin" && req.user.role !== "Chef"){
            return res.status(403).json({success:false,message:"Access Denied: Admins Only"})
        } 

        const{ MealTime,Menu:menuData }=req.body;

        const existmenu= await menuschema.findOne({MealTime});
        if(existmenu){
            return res.status(400).json({
                success:false,message:`${MealTime} menu already exists. Please update it instead.` })
        }

        if (!Array.isArray(menuData) || menuData.length === 0) {
            return res.status(400).json({ 
                success: false, message: "Menu data must be a non-empty array." });
            }

        
        const menu=new menuschema({
           MealTime,
           Menu:menuData
        });

       const savemenu = await menu.save();

        if(!savemenu){ 
            return  res.status(400).json({
                success:false,message:"Error in Creating the Menu"});
            }

        res.status(200).json({success:true,message:"successfully created the dishes",data:menu});

    }
    catch(error){

        res.status(500).json({success:false,message:"Internal Server Error",error});
    }
}; 
export default createMenu;