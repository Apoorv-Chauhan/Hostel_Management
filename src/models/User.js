import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    staffName: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    shift: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    phoneNo: { type: String, required: true, trim: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;

































