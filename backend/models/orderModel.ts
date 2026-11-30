import mongoose from "mongoose";
const { Schema, model } = mongoose;

const orderItemSchema = new Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  name: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, default: 1 },
});

const orderSchema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    // Contact details of whoever placed the order (required by the API, not here,
    // so older orders without it can still be saved)
    customer: {
      name: { type: String, trim: true },
      phone: { type: String, trim: true },
    },
    items: [orderItemSchema],
    totalPrice: { type: Number, required: true },
    paymentMethod: {
      type: String,
      default: "cash",
      enum: ["cash"],
    },
    status: {
      type: String,
      enum: ["confirmed", "pending", "delivered", "taken", "cancelled"],
      default: "pending",
    },
    orderType: {
      type: String,
      enum: ["delivery", "takeaway"],
      default: "delivery",
      required: true,
    },
    deliveryAddress: {
      street: { type: String },
      city: { type: String },
      phone: { type: String },
    },
    completedAt: { type: Date, default: null },
    // Secret used by guests to look up their own orders; never returned by default
    guestToken: { type: String, default: null, select: false },
  },
  { timestamps: true },
);

const Order = model("Order", orderSchema);
export default Order;
