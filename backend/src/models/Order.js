import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  table: { type: String, required: true },
  items: [
    {
      name: String,
      price: Number
    }
  ],
  total: Number,
  discount: Number,
  finalTotal: Number,
  paymentMethod: String,
  paymentStatus: { type: String, default: "Pending" },
  status: {
    type: String,
    enum: ["Placed", "Preparing", "Ready", "Served", "Completed"],
    default: "Placed",
  },
  active: { type: Boolean, default: true },
  date: { type: String },
});

const Order = mongoose.model("Order", orderSchema);

export default Order;
