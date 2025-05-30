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
    branch: {
      type: String,
      required: true,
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
