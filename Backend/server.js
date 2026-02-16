import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 👇 FORCE dotenv to load Backend/.env
dotenv.config({ path: path.join(__dirname, ".env") });

console.log("SUPABASE_URL:", process.env.SUPABASE_URL);

import express from "express";
import cors from "cors";
import bookingRoutes from "./routes/booking.routes.js";
import paymentRoutes from "./routes/payment.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/booking", bookingRoutes);
app.use("/api/payment", paymentRoutes);

app.listen(process.env.PORT || 5000, () => {
  console.log("Backend running on port", process.env.PORT || 5000);
});
