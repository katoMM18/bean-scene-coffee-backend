import { Router } from "express";
import auth from "../middleware/auth.js";
import Order from "../models/Order.js";

const router = Router();

router.post("/", auth, async (req, res) => {
  try {
    const { items, total } = req.body;
    const order = await Order.create({ user: req.userId, items, total });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
