import mongoose from "mongoose";

const userschema = new mongoose.Schema({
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
  DateOfJoining: { type: Date, default: Date.now },
  RoomNo: { type: String,required: true},
  BillNo: { type: String,required: true},
  Name: { type: String,required: true },
  DateOfBirth: { type: Date,required: true },
  MobileNo: { type: String,required: true },
  SameAsWhatsapp: { type: Boolean,required: true},
  Whatsapp: { type: String,required: true },
  Email: { type: String,required: true },
  PermanentAddress: { type: String,required: true },
  AddharNumber: { type: String,required: true },
  FoodType: { type: String, enum: ["Veg", "Non-Veg"], required: true },
  RoomType: { type: String, enum: ["AC", "Non-AC"], required: true },
  BedType: { type: String, enum: ["Single", "Upper", "Lower"], required: true },
  Parking: { type: Boolean },
  vehicleNo: { type: String, default: null }
 
});

const Register= mongoose.models.Register || mongoose.model("Register",userschema);
export default Register;