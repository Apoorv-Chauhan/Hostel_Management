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
      trim: true,
    },

    branch: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const DailyExpense = model("daily_expense", dailyExpenseSchema);
