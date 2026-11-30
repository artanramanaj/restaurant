import { z } from "zod";

const orderItemSchema = z.object({
  product: z.string().min(1, "Product id is required"),
  name: z.string().min(1, "Product name is required"),
  image: z.string().min(1, "Product image is required"),
  price: z.preprocess(
    (val) => parseFloat(val as string),
    z.number().min(0.01, "Price must be greater than 0"),
  ) as z.ZodType<number>,
  quantity: z.preprocess(
    (val) => parseInt(val as string),
    z.number().min(1, "Quantity must be at least 1"),
  ) as z.ZodType<number>,
});

const deliveryAddressSchema = z.object({
  street: z.string().min(1, "Street is required"),
  city: z.string().min(1, "City is required"),
  // phone now lives on `customer`; kept optional for older clients
  phone: z.string().optional(),
});

const customerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{6,20}$/, "Invalid phone number"),
});

export const guestOrdersSchema = z.object({
  orders: z
    .array(
      z.object({
        id: z.string().regex(/^[a-f\d]{24}$/i, "Invalid order id"),
        token: z.string().min(32, "Invalid guest token"),
      }),
    )
    .min(1, "At least one order is required")
    .max(50, "Too many orders"),
});

export const orderSchema = z
  .object({
    customer: customerSchema,
    items: z.array(orderItemSchema).min(1, "Order must have at least one item"),
    orderType: z.enum(["delivery", "takeaway"], {
      errorMap: () => ({ message: "Order type must be delivery or takeaway" }),
    }),
    deliveryAddress: deliveryAddressSchema.optional(),
  })
  .refine(
    (data) => {
      if (data.orderType === "delivery" && !data.deliveryAddress) {
        return false;
      }
      return true;
    },
    {
      message: "Delivery address is required for delivery orders",
      path: ["deliveryAddress"],
    },
  );
