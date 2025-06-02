import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  roomNo: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Register",
    required: true
  }
  // status: {
  //   type: String,
  //   enum: ["Present", "Absent"],
  //   required: true
  // }
}, {
  timestamps: true
});

const Attendance = mongoose.model("Attendance", attendanceSchema);
export default Attendance;
