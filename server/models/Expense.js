const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema({
  description: String,
  amount: Number,
  date: { type: Date, default: Date.now },
  payer: String, // Name of the person who paid
  group: { type: mongoose.Schema.Types.ObjectId, ref: "Group" },
  splits: [
    {
      member: String,
      amountOwed: Number,
      percent: { type: Number, default: 0 }, // For PERCENT split type
      exactAmount: { type: Number, default: 0 }, // For EXACT split type
    },
  ],
  splitType: {
    type: String,
    enum: ["EQUAL", "EXACT", "PERCENT"],
    default: "EQUAL",
  },
});

module.exports = mongoose.model("Expense", ExpenseSchema);
