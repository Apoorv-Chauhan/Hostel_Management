import { Schema, model } from "mongoose";

const certificateSchema = new Schema(
  {
    certificate_name: {
      type: String,
      required: true,
    },
    certificate_no: {
      type: String,
      required: true,
    },
    branch: {
      type: String,
      required: true,
    },
    remainder_date: {
      type: String,
      required: true,
    },
    renewal_date: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Certificate = model("certificate", certificateSchema);
