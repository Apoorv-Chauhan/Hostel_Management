import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    staffName: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    shift: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    phoneNo: { type: String, required: true, trim: true },
    password: { type: String, required: true },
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
    refreshToken: { type: String},
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;












