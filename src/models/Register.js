import mongoose from "mongoose";

const userschema = new mongoose.Schema({
  DateOfJoining: { type: Date, default: Date.now },
  RoomNo: { type: String },
  BillNo: { type: String },
  Name: { type: String },
  DateOfBirth: { type: Date },
  MobileNo: { type: String },
  SameAsWhatsapp: { type: Boolean},
  Whatsapp: { type: String },
  Email: { type: String },
  PermanentAddress: { type: String },
  AddharNumber: { type: String },
  FoodType: { type: String, enum: ["Veg", "Non-Veg"], required: true },
  RoomType: { type: String, enum: ["AC", "Non-AC"], required: true },
  BedType: { type: String, enum: ["Single", "Upper", "Lower"], required: true },
  Parking: { type: Boolean },
  vechileNo: { type: String, default: null }
 
});

const Register= mongoose.models.Register || mongoose.model("Register",userschema);
export default Register;