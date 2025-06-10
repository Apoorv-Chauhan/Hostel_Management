import { Schema, model } from "mongoose";

const storeRoomExpenseSchema = new Schema(
  {
    date: {
      type: String,
      required: true,
      trim: true,
    },
    itemName: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    pricePerUnit: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const StoreRoomExpense = model(
  "StoreRoomExpense",
  storeRoomExpenseSchema
);
