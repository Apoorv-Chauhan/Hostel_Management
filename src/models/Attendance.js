import mongoose from 'mongoose';

const allowedBranches = [
  "IOB Men's Hostel",
  "Rameswaram Men's Hostel",
  "New Men's Hostel",
  "Womens Hostel"
];

const attendanceSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  branchName: {
    type: String,
    required: true,
    enum: allowedBranches,
    trim: true
  },
  attendanceList: [
    {
      userId: mongoose.Schema.Types.ObjectId,
      userName: String,
      foodType: String,
      status: Boolean,
      roomNo: String,
      floorNumber: String,
      branchName: {
        type: String,
        enum: allowedBranches,
        trim: true
      }
    }
  ]
}, { timestamps: true });


attendanceSchema.index({ branchName: 1, date: 1 }, { unique: true });

export default mongoose.model("Attendance", attendanceSchema);
