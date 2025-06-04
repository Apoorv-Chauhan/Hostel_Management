import roomRent from "../../models/roomRent.js";
import User from "../../models/User.js";


const updateRoomsRent= async(req,res)=>{
    try{

    if(req.user.role!=="Admin"){
    return res.status(403).json({success:false,message:"Authorization requied,Admin only  Acess"});
    }


    const {id} =req.params;
    const{
    branchName,
    ResidentName,
    RoomNo,
    Registrationfee,
    RoomDeposit,
    RoomRent,
    EBDeposit,
    Total,
    Advance,
    Balance,
    Status,
    Payment,
    Mode
}=req.body;



const updatedata=await roomRent.findByIdAndUpdate(
    id,{
    branchName,
    ResidentName,
    RoomNo,
    Registrationfee,
    RoomDeposit,
    RoomRent,
    EBDeposit,
    Total,
    Advance,
    Balance,
    Status,
    Payment,
    Mode:Payment === "offline" ? "Cash" : Mode
},

{ new:true, runValidators:true }
);

if(!updatedata){return res.status(404).json({success:false,message:"User Record Not Found"});
}

res.status(200).json({success:true,message:"Successfully Updated User Data"});

    }
    catch(error){
        console.log(error);
        res.status(500).json({success:false,message:"Internal Server Errror"});
    }
}
export default updateRoomsRent;