import mongoose from "mongoose";

const electricityBillSchema = new mongoose.Schema({
  SNo: { type: Number, required: true },
  RoomNo: { type: String, required: true },
  Month: { type: String, required: true },
  PrevMonth: { type: Number, required: true },
  CurrentMonth: { type: Number, required: true },
  Amount: { type: Number, required: true },
  Sharing: { type: Number, required: true },
  Status: {
    type: String,
    enum: ["paid", "unpaid"],
    default: "unpaid",
    required: true
  },
  branchName: {
    type: String,
    required: true,
    enum: [
      "IOB Men's Hostel",
      "Rameswaram Men's Hostel",
      "New Men's Hostel",
      "Womens Hostel",
    ],
  }
}, {
  timestamps: true
});

electricityBillSchema.virtual("Units").get(function () {
  return this.CurrentMonth - this.PrevMonth;
});

electricityBillSchema.virtual("PerHead").get(function () {
  return this.Sharing ? Math.round(this.Amount / this.Sharing) : 0;
});

electricityBillSchema.set("toJSON", { virtuals: true });
electricityBillSchema.set("toObject", { virtuals: true });

const ElectricityBill = mongoose.models.ElectricityBill || mongoose.model("ElectricityBill", electricityBillSchema);
export default ElectricityBill;
