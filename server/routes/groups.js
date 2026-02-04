const express = require("express");
const router = express.Router();
const Group = require("../models/Group");
const Expense = require("../models/Expense");
const { simplifyDebts } = require("../utils/balanceEngine");

// Create Group
router.post("/", async (req, res) => {
  try {
    const { name, creatorId, members } = req.body;

    // Validate member limit (Max 3 + Creator = 4)
    if (members.length > 3) {
      return res.status(400).json({ error: "Max 3 additional members allowed." });
    }

    const group = await Group.create({
      name,
      creator: creatorId,
      members: members.map((m) => ({ name: m })),
    });
    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get User's Groups
router.get("/user/:userId", async (req, res) => {
  try {
    const groups = await Group.find({ creator: req.params.userId }).populate("expenses");
    res.json(groups);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Single Group details with Balances
router.get("/:id", async (req, res) => {
  try {
    const group = await Group.findById(req.params.id).populate("expenses");
    if (!group) return res.status(404).json({ error: "Group not found" });

    // Calculate Balances on the fly
    let transactions = [];
    group.expenses.forEach((exp) => {
      exp.splits.forEach((split) => {
        if (split.member !== exp.payer) {
          transactions.push({
            from: split.member,
            to: exp.payer,
            amount: split.amountOwed,
          });
        }
      });
    });

    const settlements = simplifyDebts(transactions);
    res.json({ ...group._doc, settlements });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete Group (Cascade)
router.delete("/:id", async (req, res) => {
  try {
    const groupId = req.params.id;
    // Delete all linked expenses
    await Expense.deleteMany({ group: groupId });
    // Delete the group
    await Group.findByIdAndDelete(groupId);
    res.json({ message: "Group and associated expenses deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
