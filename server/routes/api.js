const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Group = require("../models/Group");
const Expense = require("../models/Expense");
const { simplifyDebts } = require("../utils/balanceEngine");

// --- AUTH ---
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });
  res.json(user);
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(400).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({
    token,
    user: { id: user._id, name: user.name, email: user.email },
  });
});

// --- GROUPS ---
router.post("/groups", async (req, res) => {
  const { name, creatorId, members } = req.body;
  // Members is array of strings (names)
  const group = await Group.create({
    name,
    creator: creatorId,
    members: members.map((m) => ({ name: m })),
  });
  res.json(group);
});

router.get("/groups/:userId", async (req, res) => {
  const groups = await Group.find({ creator: req.params.userId }).populate(
    "expenses",
  );
  res.json(groups);
});

router.get("/group/:id", async (req, res) => {
  const group = await Group.findById(req.params.id).populate("expenses");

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
});

// --- EXPENSES ---
router.post("/expenses", async (req, res) => {
  const { description, amount, payer, groupId, splits } = req.body;

  const expense = await Expense.create({
    description,
    amount,
    payer,
    group: groupId,
    splits,
  });

  await Group.findByIdAndUpdate(groupId, { $push: { expenses: expense._id } });
  res.json(expense);
});

// --- MINTSENSE AI (Mocked for stability without API Key) ---
router.post("/mintsense", async (req, res) => {
  const { prompt } = req.body;
  // In real app, call OpenAI API here.
  // Returning mock response for demonstration:
  if (prompt.toLowerCase().includes("pizza")) {
    res.json({
      description: "Pizza Night",
      amount: 450,
      payer: "Me",
      splits: "EQUAL",
    });
  } else {
    res.json({ description: "Unknown Expense", amount: 0 });
  }
});

module.exports = router;
