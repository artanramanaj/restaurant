import dotenv from "dotenv";
import { fileURLToPath } from "url";
// Load .env from the project root regardless of where the server is started from
dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });
import express, { Request, Response } from "express";
import mongoose from "mongoose";
import productRouter from "./routes/productRoutes.js";
import categoryRouter from "./routes/categoryRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import jobRouter from "./routes/jobRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import userRouter from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import path from "path";
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Connection failed:", err));

app.use("/api/users", userRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/orders", orderRouter);
app.use("/api/products", productRouter);
app.use("/api/jobs", jobRouter);
app.get("/", (req: Request, res: Response) => {
  res.send("Hello from TypeScript + Express!");
});
app.use(errorHandler);

app.listen(port, () => console.log(`Server running on port ${port}`));
