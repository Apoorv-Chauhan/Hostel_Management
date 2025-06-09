import { Schema, model } from "mongoose";

const certificateSchema = new Schema(
  {
    certificate_name: {
      type: String,
      required: true,
      trim: true,
    },
    certificate_no: {
      type: String,
      required: true,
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
    remainder_date: {
      type: String,
      required: true,
      trim: true,
    },
    renewal_date: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Certificate = model("certificate", certificateSchema);
