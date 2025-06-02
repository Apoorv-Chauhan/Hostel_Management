import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  Floor: { type: String, required: true },
  RoomType: { type: String, enum: ["AC", "Non-AC"], required: true },
  RoomNo: { type: String, required: true, unique: true },
  Capacity: { type: Number, required: true },
  Occupied: { type: Number, required: true, default: 0 },
  Rate: { type: Number, required: true }
}, {
  timestamps: true
});
const Room = mongoose.models.Room || mongoose.model("Room", roomSchema);

export default Room;
