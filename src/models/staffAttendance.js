import mongoose from "mongoose";

const allowedBranches = [
  "IOB Men's Hostel",
  "Rameswaram Men's Hostel",
  "New Men's Hostel",
  "Womens Hostel"
];

const staffAttendanceSchema = new mongoose.Schema(
  {
    uid: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    staffName: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    shift: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    present: {
      type: Boolean,
      required: true,
    },
    branchName: {
      type: String,
      required: true,
      trim: true,
      enum: allowedBranches,
      index: true,
    }
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate entries for same user/date/branch
staffAttendanceSchema.index({ uid: 1, date: 1, branchName: 1 }, { unique: true });

export default mongoose.model("StaffAttendance", staffAttendanceSchema);
