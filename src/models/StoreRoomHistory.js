import { Schema, model } from "mongoose";

const storeRoomHistorySchema = new Schema(
  {
    itemName: {
      type: String,
      required: true,
      unique: true,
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
  },
  {
    timestamps: true,
  }
);

export const StoreRoomHistory = model(
  "StoreRoomHistory",
  storeRoomHistorySchema
);
