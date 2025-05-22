import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    phoneNumber: { type: String, default: null },
    email: { type: String, default: null, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String },
    createdAt: { type: Date, default: Date.now },
    userID: { type: Number, unique: true }, // This automatically creates the index
    uuid: { type: String, unique: true },
    firstName: { type: String, default: null },
    lastName: { type: String, default: null },
    userImage: {
      type: String,
      default: "https://cdn-icons-png.flaticon.com/512/6522/6522516.png",
    },
    verified: { type: Boolean, default: false },
    resetPasswordToken: String,
    resetPasswordExpiry: Date,
    refreshToken: { type: String},

  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);


export default User;