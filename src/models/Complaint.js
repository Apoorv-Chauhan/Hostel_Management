import { Schema, model } from "mongoose";

const allowedBranches = [
  "IOB Men's Hostel",
  "Rameswaram Men's Hostel",
  "New Men's Hostel",
  "Womens Hostel",
];

const complaintSchema = new Schema(
  {
    floor: {
      type: Number,
      required: true,
    },
    room_no: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: String,
      required: true,
      trim: true,
    },
    issue: {
      type: String,
      required: true,
      trim: true,
    },
    issue_description: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "Working", "Solved"],
      trim: true,
    },
    branchName: {
      type: String,
      required: true,
      enum: allowedBranches,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Complaint = model("complaint", complaintSchema);
