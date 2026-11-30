import express from "express";
import {
  claimGuestOrders,
  createOrder,
  deleteOrder,
  getGuestOrders,
  getMyOrders,
  getOrder,
  getOrders,
  getTotalOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";
import {
  protect,
  adminOnly,
  optionalAuth,
} from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import { orderSchema, guestOrdersSchema } from "../validations/orderSchema.js";
const router = express.Router();

router
  .route("/")
  .post(optionalAuth, validate(orderSchema), createOrder)
  .get(protect, adminOnly, getOrders);
router.route("/total").get(protect, adminOnly, getTotalOrders);
// customer routes (must stay above "/:id")
router.route("/my").get(protect, getMyOrders);
router.route("/guest").post(validate(guestOrdersSchema), getGuestOrders);
router
  .route("/claim")
  .post(protect, validate(guestOrdersSchema), claimGuestOrders);
router
  .route("/:id")
  .get(protect, adminOnly, getOrder)
  .delete(protect, adminOnly, deleteOrder);
router.route("/:id/status").put(protect, adminOnly, updateOrderStatus);

export default router;
