import mongoose from "mongoose";
const rentschema = new mongoose.Schema({
  branchName: { type: String,required: true},
  ResidentName: { type: String, required: true },
  RoomNo: { type: String, required: true },
  Registrationfee: { type: Number, required: true },
  RoomDeposit: { type: Number, required: true },
  RoomRent: { type: Number, required: true },
  EBDeposit: { type: Number, required: true },
  Total: { type: Number, required: true },
  Advance: { type: Number, required: true },
  Balance: { type: Number, required: true },
  Status: { type: String, required: true },
  PaymentMethod: { type: String, required: true },   // Check this name carefully
  Mode: { type: String },
});

const roomRent=mongoose.model("RoomRent",rentschema);
export default roomRent;