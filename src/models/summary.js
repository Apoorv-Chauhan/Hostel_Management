// models/Summary.js
import mongoose from "mongoose";

const summarySchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now
  },
  totalPresent: {
    type: Number,
    required: true
  },
  totalVeg: {
    type: Number,
    required: true
  },
  totalNonVeg: {
    type: Number,
    required: true
  }
});

const Summary = mongoose.model("Summary", summarySchema);
export default Summary;
