import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    name: { type: String, required: true },
    branch: { type: String, required: true },
    position: { type: String, required: true },
    photo: { type: String, required: true },
 

  },
  { timestamps: true }
);

const Achievement = mongoose.model("Achievement", achievementSchema);
export default Achievement;
