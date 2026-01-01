import express from "express";
import {
  addProducts,
  getProductById,
  getproducts,
  updateProduct,
  deleteProduct,
} from "../controllers/Products.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";

const router = express.Router();

// Public routes - anyone can view products
router.get("/", getproducts);
router.get("/:id", getProductById);

// Protected routes - only admin can add, update, delete products
router.post("/add", verifyToken, verifyAdmin, addProducts);
router.put("/:id", verifyToken, verifyAdmin, updateProduct);
router.patch("/:id", verifyToken, verifyAdmin, updateProduct);
router.delete("/:id", verifyToken, verifyAdmin, deleteProduct);

export default router;
