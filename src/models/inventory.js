import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    itemName: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true },
    used: { type: Number, required: true },
    balance: { type: Number, required: true },
  },
  { timestamps: true }
);

const Inventory = mongoose.models.Inventory || mongoose.model("Inventory", inventorySchema);

export default Inventory;
