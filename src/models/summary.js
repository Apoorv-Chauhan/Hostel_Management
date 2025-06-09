import mongoose from 'mongoose';

const summarySchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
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
    unique: true, // 👈 Only branchName is unique
  },
  totalPresent: { type: Number, default: 0 },
  totalVeg: { type: Number, default: 0 },
  totalNonVeg: { type: Number, default: 0 },
});
summarySchema.index({ branchName: 1, date: 1 }, { unique: true });
export default mongoose.model('Summary', summarySchema);
