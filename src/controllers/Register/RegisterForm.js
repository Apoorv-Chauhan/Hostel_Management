import Register from "../../models/Register.js";

const register=async(req,res)=>{
    try{
        const{
            DateOfJoining,
            RoomNo,
            BillNo,
            Name,
            Dob,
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

    
        const exisitinguser= await Register.findOne({
            $or:[{MobileNo},{AddharNumber}],
        });
        
        if(exisitinguser){
            const errorfield=exisitinguser.MobileNo==MobileNo ? "PhoneNumber":
            exisitinguser.AddharNumber==AddharNumber ? "AadharNumber" : "UnknownField";
            return res
            .status(400)
            .json({success:false,message:`${errorfield} is already registered.`});

        }

        const newuser= new Register({
            DateOfJoining,
            RoomNo,
            BillNo,
            Name,
            Dob,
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
           
            
        });
        await newuser.save();
        res.status(200).json({success:true,message:`User Registered Successfully`});
  
    }
    catch (error) {
    console.error("Error in Registering:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export default register;