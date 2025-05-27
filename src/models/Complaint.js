import { Schema, model } from "mongoose";

const complaintSchema = new Schema(
  {
    floor: {
      type: Number,
      required: true,
    },
    room_no: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    issue: {
      type: String,
      required: true,
    },
    issue_description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

export const Complaint = model("complaint", complaintSchema);
