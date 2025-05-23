import User from "../../models/User.js";

const SignUp=async(req,res)=>{
    try{
        const{
            DateOfJoining,
            RoomNo,
            BillNo,
            Name,
            Dob,
            MobileNo,
            Whatsapp,
            Email,
            PermanentAddress,
            AddharNumber,
            FoodType,
            Parking,
            vechileNo,
        }=req.body;

    
        const exisitinguser= await User.findOne({
            $or:[{MobileNo},{AddharNumber}],
        });
        
        if(exisitinguser){
            const errorfield=exisitinguser.MobileNo==MobileNo ? "PhoneNumber":
            exisitinguser.AddharNumber==AddharNumber;
            return res
            .status(400)
            .json({success:false,message:`${errorfield} is already registered.`});

        }

        const newuser= new User({
            DateOfJoining,
            RoomNo,
            BillNo,
            Name,
            Dob,
            MobileNo,
            Whatsapp,
            Email,
            PermanentAddress,
            AddharNumber,
            FoodType,
            Parking,
            vechileNo,
           
            
        });
        await newuser.save();
        res.status(200).json({success:true,message:`User Registered Successfully`});
  
    }
    catch (error) {
    console.error("Error in signup:", error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export default SignUp;