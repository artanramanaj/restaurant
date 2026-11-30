import Order from "../models/orderModel.js";
import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { customError } from "../middleware/errorHandler.js";
import asyncHandler from "express-async-handler";
import crypto from "crypto";

export const getOrders = asyncHandler(async (req: Request, res: Response) => {
  const limit = Number(req.query.limit) || 6;
  const page = Number(req.query.page) || 1;
  const skip = (page - 1) * limit;

  const total = await Order.countDocuments();

  const orders = await Order.find({})
    .populate("user", "username email")
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const totalPages = Math.ceil(total / limit);

  res.status(StatusCodes.OK).json({
    orders,
    pagination: {
      total,
      pages: totalPages,
      page,
    },
  });
});

export const getOrder = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const order = await Order.findById(id)
    .populate("user", "username email")
    .exec();

  if (!order) {
    throw new customError(
      `order with id ${id} does not exist`,
      StatusCodes.BAD_REQUEST,
    );
  }

  res.status(StatusCodes.OK).json(order);
});

export const createOrder = asyncHandler(async (req: Request, res: Response) => {
  const { items, deliveryAddress, orderType, customer } = req.body;
  if (!items || items.length === 0) {
    throw new customError("No order items", StatusCodes.BAD_REQUEST);
  }

  if (orderType === "delivery" && !deliveryAddress) {
    throw new customError(
      "Delivery address is required for delivery orders",
      StatusCodes.BAD_REQUEST,
    );
  }

  const totalPrice = items.reduce(
    (acc: number, item: { price: number; quantity: number }) =>
      acc + item.price * item.quantity,
    0,
  );

  // Guests get a secret token so they can look up this order later
  const guestToken = req.user ? null : crypto.randomBytes(24).toString("hex");

  const order = await Order.create({
    user: req.user?.id || null,
    customer: { name: customer.name.trim(), phone: customer.phone.trim() },
    items,
    totalPrice,
    orderType,
    deliveryAddress: orderType === "delivery" ? deliveryAddress : null,
    guestToken,
  });

  const orderObj = order.toObject();
  delete (orderObj as { guestToken?: string | null }).guestToken;

  res.status(StatusCodes.CREATED).json({
    message: "Order created",
    order: orderObj,
    ...(guestToken && { guestToken }),
  });
});

export const getMyOrders = asyncHandler(
  async (req: Request, res: Response) => {
    const limit = Number(req.query.limit) || 5;
    const page = Number(req.query.page) || 1;
    const skip = (page - 1) * limit;
    const filter = { user: req.user!.id };

    const total = await Order.countDocuments(filter);
    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(StatusCodes.OK).json({
      orders,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        page,
      },
    });
  },
);

type GuestOrderRef = { id: string; token: string };

const guestOrdersFilter = (orders: GuestOrderRef[]) => ({
  user: null,
  $or: orders.map((o) => ({ _id: o.id, guestToken: o.token })),
});

export const getGuestOrders = asyncHandler(
  async (req: Request, res: Response) => {
    const { orders } = req.body as { orders: GuestOrderRef[] };
    const result = await Order.find(guestOrdersFilter(orders)).sort({
      createdAt: -1,
    });
    res.status(StatusCodes.OK).json({ orders: result });
  },
);

export const claimGuestOrders = asyncHandler(
  async (req: Request, res: Response) => {
    const { orders } = req.body as { orders: GuestOrderRef[] };
    const result = await Order.updateMany(guestOrdersFilter(orders), {
      $set: { user: req.user!.id, guestToken: null },
    });
    res.status(StatusCodes.OK).json({ claimed: result.modifiedCount });
  },
);

export const updateOrderStatus = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = [
      "pending",
      "confirmed",
      "preparing",
      "delivered",
      "taken",
      "cancelled",
    ];

    if (!validStatuses.includes(status)) {
      throw new customError("Invalid status", StatusCodes.BAD_REQUEST);
    }

    const order = await Order.findById(id);

    if (!order) {
      throw new customError("Order not found", StatusCodes.NOT_FOUND);
    }

    if (order.status === "delivered" || order.status === "taken") {
      throw new customError(
        "Cannot update a completed order",
        StatusCodes.BAD_REQUEST,
      );
    }

    if (order.status === "cancelled") {
      throw new customError(
        "Cannot update a cancelled order",
        StatusCodes.BAD_REQUEST,
      );
    }

    if (status === "delivered" && order.orderType !== "delivery") {
      throw new customError(
        "Cannot mark a takeaway order as delivered",
        StatusCodes.BAD_REQUEST,
      );
    }

    if (status === "taken" && order.orderType !== "takeaway") {
      throw new customError(
        "Cannot mark a delivery order as taken",
        StatusCodes.BAD_REQUEST,
      );
    }

    order.status = status;
    if (status === "delivered" || status === "taken") {
      order.completedAt = new Date();
    }

    await order.save();

    res
      .status(StatusCodes.OK)
      .json({ message: `Order status updated to ${status}`, order });
  },
);

export const deleteOrder = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const order = await Order.findByIdAndDelete(id);
  if (!order) {
    throw new customError(
      `order with id ${id} does not exist`,
      StatusCodes.BAD_REQUEST,
    );
  }
  res.status(StatusCodes.OK).json({ message: "Order deleted successfully" });
});

export const getTotalOrders = asyncHandler(
  async (req: Request, res: Response) => {
    const total = await Order.countDocuments({});
    res.status(StatusCodes.OK).json({ total });
  },
);
