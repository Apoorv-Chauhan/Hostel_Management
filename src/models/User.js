import mongoose from "mongoose";

const userschema = new mongoose.Schema({
  DateOfJoining: { type: Date, default: Date.now },
  RoomNo: { type: String },
  BillNo: { type: String },
  Name: { type: String },
  Dob: { type: Date },
  MobileNo: { type: String },
  Whatsapp: { type: String },
  Email: { type: String },
  PermanentAddress: { type: String },
  AddharNumber: { type: String },
   FoodType: { type: String },
  Parking: { type: Boolean },
  vechileNo: { type: String,default:null },
 
});

const User = mongoose.models.User || mongoose.model("User", userschema);
export default User;