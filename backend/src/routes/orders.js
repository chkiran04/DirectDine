import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

/* ⭐ Create New Order */
router.post("/", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json({ success: true, order: newOrder });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
});

/* ⭐ Get All Orders */
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ date: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/* ⭐ Get Active Orders (for table occupancy) */
router.get("/active", async (req, res) => {
  try {
    const orders = await Order.find({ active: true });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/* ⭐ Complete Order → Table becomes free */
router.put("/complete/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ msg: "Order not found" });

    order.status = "Completed";
    order.paymentStatus = "Settled";
    order.active = false;

    await order.save();

    res.json({ success: true, msg: "Order completed and table released", order });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
});

/* ⭐ Update Order */
router.put("/:id", async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ success: true, order: updated });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
});

/* ⭐ Delete Order */
router.delete("/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ success: true, msg: "Order deleted" });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
});

export default router;
