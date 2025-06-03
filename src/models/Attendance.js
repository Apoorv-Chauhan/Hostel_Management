import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  branchName: { type: String, required: true },
  attendanceList: [
    {
      userId: mongoose.Schema.Types.ObjectId,
      userName: String,
      foodType: String,
      status: Boolean,
      roomNo: String,
      floorNumber: String,
      branchName: String
    }
  ]
}, { timestamps: true });


attendanceSchema.index({  branchName: 1 }, { unique: true });

export default mongoose.model("Attendance", attendanceSchema);
