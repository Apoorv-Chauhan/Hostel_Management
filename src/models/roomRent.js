import mongoose from "mongoose";
const rentschema=new mongoose.Schema({
      branchName: {
      type: String,
      required: true,
      enum: [
        "IOB Men's Hostel",
        "Rameswaram Men's Hostel",
        "New Men's Hostel",
        "Womens Hostel",
        "Common"
      ],
      trim: true,
    },
    ResidentName:{type:String,required:true},
    RoomNo:{type:String,required:true},
    Registrationfee:{type:String,required:true},
    RoomDeposit:{type:String,required:true},
    RoomRent:{type:String,required:true},
    EBDeposit:{type:String,required:true},
    Total:{type:String,required:true},
    Advance:{type:String,required:true},
    Balance:{type:String,required:true},
    Status:{type:String,enum:["paid","unpaid"],required:true},
    PayementMethod:{type:String,enum:["offline","online"],required:true},
    Mode:{type:String,enum:["cash","gpay","paytm","others"],required:true},
});
const roomRent=mongoose.model("RoomRent",rentschema);
export default roomRent;