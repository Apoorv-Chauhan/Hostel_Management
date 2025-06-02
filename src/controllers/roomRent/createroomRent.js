import roomRent from "../../models/roomRent.js";
import User from "../../models/User.js";

const createRoomsRent= async(req,res)=>{
    try{

    if(req.user.role!=="Admin"){
    return res.status(403).json({success:false,message:"Authorization requied,Admin only  Acess"});
    }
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

const existuser=await roomRent.findOne({
    $and:[{ResidentName},{RoomNo}]
});


if(existuser){
    return res.status(403).json({success:false,message:"User already exist"});
}



const data=new roomRent({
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
});
await data.save();
res.status(200).json({success:true,message:"Successfully Room Rent Created"});

    }
    catch(error){
        console.log(error);
        res.status(500).json({success:false,message:"Internal Server Errror"});
    }
}
export default createRoomsRent;