import menuschema from "../../../src/models/FoodMenuSchema.js";

const updateMenu=async(req,res) => {
    try{

          if(req.user.role!=="Admin" && req.user.role!=="Chef"){
            return res.status(403).json({success:false,message:"Access Denied: Admins Only"})
        }

        const{ MealTime,Menu:menuData }=req.body;

        if (!MealTime || !menuData) { return res.status(400).json({ success: false, message: "MealTime and Menu data are required." }); }

        const exist=await menuschema.findOne({MealTime}).lean();

        if(!exist){return res.status(404).json({success:false,message:"Menu Not Found"});}

        const existingDishes = exist.Menu.map(item => item.dish);
        
        const newDishes = menuData.map(item => item.dish);

        const isSameDishes = existingDishes.length === newDishes.length &&
         existingDishes.every(dish => newDishes.includes(dish));

        if(isSameDishes){return res.status(404).json({success:false,message:"Menu Having Same Data"});}

        
        
        const updatemenu=await menuschema.findOneAndUpdate(
            {MealTime},
            {Menu:menuData},
            { new:true}
        );

        if(!updatemenu){ return  res.status(404).json({success:false,message:"Error in Updating the Menu"});}


        res.status(200).json({success:true,message:"successfully Updated the dishes",data:updatemenu});

    }
    catch(error){
        console.log(error);
        res.status(500).json({success:false,message:"Internal Server Error",error});
    }
}; 
export default updateMenu;