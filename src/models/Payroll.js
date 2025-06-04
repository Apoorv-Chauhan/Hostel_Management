import { Schema, model } from "mongoose";

const payrollSchema = new Schema(
  {
    date: {
      type: String,
      required: true,
      trim: true,
    },
    staff_name: {
      type: String,
      required: true,
      trim: true,
    },
    staff_role: {
      type: String,
      required: true,
      trim: true,
    },
    salary: {
      type: Number,
      required: true,
      trim: true,
    },
    advance: {
      type: Number,
      required: true,
      trim: true,
    },
    balance: {
      type: Number,
      required: true,
    },
    overtime: {
      type: Number,
      required: true,
    },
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
    },
  },
  {
    timestamps: true,
  }
);

export const Payroll = model("payroll", payrollSchema);
