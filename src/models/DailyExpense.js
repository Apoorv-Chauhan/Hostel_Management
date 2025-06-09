import { Schema, model } from "mongoose";

const dailyExpenseSchema = new Schema(
  {
    date: {
      type: String,
      required: true,
      trim: true,
    },
    work: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["Paid", "Unpaid"],
      trim: true,
    },
    branchName: {
      type: String,
      required: true,
      enum: [
        "IOB Men's Hostel",
        "Rameswaram Men's Hostel",
        "New Men's Hostel",
        "Womens Hostel",
        "Common",
      ],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const DailyExpense = model("daily_expense", dailyExpenseSchema);
