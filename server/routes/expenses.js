const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const Group = require("../models/Group");

// Add Expense
router.post("/", async (req, res) => {
  try {
    const { description, amount, payer, groupId, splits, splitType } = req.body;
    
    console.log("Receive Expense Payload:", { description, amount, payer, groupId, splits, splitType });

    let finalSplits = [];
    const totalAmount = parseFloat(amount);

    if (splitType === "EQUAL") {
      const splitAmount = parseFloat((totalAmount / splits.length).toFixed(2));
      // Adjust last person to handle rounding diffs
      let currentSum = 0;
      finalSplits = splits.map((s, index) => {
        let owed = splitAmount;
        if (index === splits.length - 1) {
           owed = parseFloat((totalAmount - currentSum).toFixed(2));
        } else {
           currentSum += owed;
        }
        return { member: s.member, amountOwed: owed };
      });
    } else if (splitType === "PERCENT") {
      let currentSum = 0;
      finalSplits = splits.map((s, index) => {
        let owed = parseFloat(((totalAmount * s.percent) / 100).toFixed(2));
        if (index === splits.length - 1) {
             // ensure total matches exactly ? Or trust calc? 
        }
        return { member: s.member, amountOwed: owed, percent: s.percent };
      });
    } else if (splitType === "EXACT") {
       // Validate sum
       const sum = splits.reduce((acc, curr) => acc + parseFloat(curr.exactAmount), 0);
       if (Math.abs(sum - totalAmount) > 0.1) {
         console.warn("Split mismatch:", sum, totalAmount);
         return res.status(400).json({ error: "Split amounts do not equal total" });
       }
       finalSplits = splits.map(s => ({ member: s.member, amountOwed: s.exactAmount, exactAmount: s.exactAmount }));
    } else {
      // Default fallback (legacy)
       finalSplits = splits; 
    }

    console.log("Final Splits Calculated:", finalSplits);

    const expense = await Expense.create({
      description,
      amount: totalAmount,
      payer,
      group: groupId,
      splits: finalSplits,
      splitType
    });

    console.log("Expense Created DB ID:", expense._id);

    await Group.findByIdAndUpdate(groupId, { $push: { expenses: expense._id } });
    res.json(expense);
  } catch (err) {
    console.error("Expense Route Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Mock AI endpoint
router.post("/mintsense", async (req, res) => {
  const { prompt } = req.body;
  // Mock response
  const lower = prompt.toLowerCase();
  
  if (lower.includes("pizza")) {
    res.json({
        description: "Pizza Party",
        amount: 500,
        splitType: "EQUAL",
        likelyMembers: ["Alice", "Bob"]
    });
  } else if (lower.includes("trip")) {
     res.json({
         description: "Road Trip Fuel",
         amount: 1200,
         splitType: "EQUAL",
         likelyMembers: ["All"]
     });
  } else {
    res.json({ description: "Expense", amount: 0 });
  }
});

module.exports = router;
