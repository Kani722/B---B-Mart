import express from "express";
import {
  UserLogin,
  UserRegister,
  addToCart,
  addToFavorites,
  getAllCartItems,
  clearCart,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  getUserFavourites,
  placeOrder,
  removeFromCart,
  removeFromFavorites,
  getAllUsers,
} from "../controllers/User.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { verifyAdmin } from "../middleware/verifyAdmin.js";

const router = express.Router();

router.post("/signup", UserRegister);
router.post("/signin", UserLogin);

//cart
router.get("/cart", verifyToken, getAllCartItems);
router.post("/cart", verifyToken, addToCart);
router.patch("/cart", verifyToken, removeFromCart);
router.delete("/cart", verifyToken, clearCart);

//order
router.get("/order", verifyToken, getAllOrders);
router.get("/order/:id", verifyToken, getOrderById);
router.post("/order", verifyToken, placeOrder);
router.put("/order/:id", verifyToken, updateOrder);
router.patch("/order/:id", verifyToken, updateOrder);
router.delete("/order/:id", verifyToken, deleteOrder);

//favourites
router.get("/favorite", verifyToken, getUserFavourites);
router.post("/favorite", verifyToken, addToFavorites);
router.patch("/favorite", verifyToken, removeFromFavorites);

//admin routes
router.get("/all", verifyToken, verifyAdmin, getAllUsers);

export default router;
