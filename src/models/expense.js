import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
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
    },
  },
  { timestamps: true }
);

expenseSchema.pre("save", function (next) {
  this.price = this.quantity * this.pricePerUnit;
  next();
});

const Expense = mongoose.models.Expense || mongoose.model("Expense", expenseSchema);

export default Expense;

