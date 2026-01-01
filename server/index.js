import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import * as dotenv from "dotenv";
import UserRouter from "./routes/User.js";
import ProductRoutes from "./routes/Products.js";

// Load environment variables
dotenv.config();

// Validate required environment variables
if (!process.env.JWT) {
  console.error("ERROR: JWT secret is not defined in .env file!");
  console.error("Please create a .env file in the server directory with: JWT=your-secret-key");
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Hello GFG Developers",
  });
});

app.use("/api/user/", UserRouter);
app.use("/api/products/", ProductRoutes);

//error handler (must be placed AFTER all routes)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  return res.status(status).json({
    success: false,
    status,
    message,
  });
});

mongoose.connect(process.env.MODNO_DB,{}).then(() => console.log("Connected to MONGO DB")).catch((err) => {
  console.error("MongoDB connection error:", err);
  process.exit(1);
});
const startServer = async () => {
  try {
    
    app.listen(8080, () => console.log("Server started on port 8080"));
  } catch (error) {
    console.log(error);
  }
};

startServer();
