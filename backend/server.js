import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

import connectDB from "./config/db.js";
import bookingRoutes from "./routes/bookingRoutes.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api", bookingRoutes);

app.get("/", (req, res) => {
  res.send("Tyre Booking API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
