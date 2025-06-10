import { Schema, model } from "mongoose";

const storeRoomInventorySchema = new Schema(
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
    used: {
      type: Number,
      required: true,
    },
    balance: {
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
        "Common",
      ],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const StoreRoomInventory = model(
  "StoreRoomInventory",
  storeRoomInventorySchema
);
