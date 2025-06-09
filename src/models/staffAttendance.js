import mongoose from "mongoose";

const allowedBranches = [
  "IOB Men's Hostel",
  "Rameswaram Men's Hostel",
  "New Men's Hostel",
  "Womens Hostel"
];


const staffAttendanceSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    index: true
  },
  branchName: {
    type: String,
    required: true,
    trim: true,
    enum: allowedBranches,
    index: true
  },
  attendance: [
    {
      uid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
      },
      staffName: String,
      role: String,
      shift: String,
      present: Boolean
    }
  ]
}, { timestamps: true });

// Ensure only one document per day per branch
staffAttendanceSchema.index({ date: 1, branchName: 1 }, { unique: true });

export default mongoose.model("StaffAttendance", staffAttendanceSchema);
