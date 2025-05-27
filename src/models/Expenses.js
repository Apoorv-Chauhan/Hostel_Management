import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      default: Date.now,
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
    pricePerUnit: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
    },
    used: {
      type: Number,
      default: 0,
    },
    balance: {
      type: Number,
    },
  },
  { timestamps: true }
);

// Auto-calculate price and balance
expenseSchema.pre("save", function (next) {
  this.price = this.quantity * this.pricePerUnit;
  this.balance = this.quantity - (this.used || 0);
  next();
});

const Expense = mongoose.models.Expense || mongoose.model("Expense", expenseSchema);

export default Expense;

