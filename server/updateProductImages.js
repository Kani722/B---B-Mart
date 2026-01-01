import mongoose from "mongoose";
import dotenv from "dotenv";
import Products from "./models/Products.js";

dotenv.config();

// Updated product images mapping
const productImageUpdates = {
  // Dry Food Category
  "Premium Basmati Rice": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=600&fit=crop",
  "Whole Wheat Flour": "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&h=600&fit=crop",
  "Red Lentils": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&h=600&fit=crop",
  "Chana Dal": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&h=600&fit=crop",
  "Toor Dal": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&h=600&fit=crop",
  "Sugar": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=600&fit=crop",
  "Salt": "https://images.unsplash.com/photo-1608039829573-6882b4ee2f3f?w=600&h=600&fit=crop",
  "Black Pepper": "https://images.unsplash.com/photo-1608039755403-742f9e82f110?w=600&h=600&fit=crop",
  
  // Spices Category
  "Detergent Powder": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&h=600&fit=crop",
  "Dish Soap": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&h=600&fit=crop",
  "Toilet Cleaner": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&h=600&fit=crop",
  "Floor Cleaner": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&h=600&fit=crop",
  "Fabric Softener": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&h=600&fit=crop",
  "Paper Towels": "https://images.unsplash.com/photo-1600265389675-6ec54038b5b1?w=600&h=600&fit=crop",
  "Trash Bags": "https://images.unsplash.com/photo-1600265389675-6ec54038b5b1?w=600&h=600&fit=crop",
  "Hand Soap": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=600&h=600&fit=crop",
  
  // Food Cupboard Category
  "Cooking Oil": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=600&fit=crop",
  "Mustard Oil": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=600&fit=crop",
  "Tomato Ketchup": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=600&fit=crop",
  "Soy Sauce": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=600&fit=crop",
  "Turmeric Powder": "https://images.unsplash.com/photo-1608039829573-6882b4ee2f3f?w=600&h=600&fit=crop",
  "Red Chili Powder": "https://images.unsplash.com/photo-1608039829573-6882b4ee2f3f?w=600&h=600&fit=crop",
  "Coriander Powder": "https://images.unsplash.com/photo-1608039829573-6882b4ee2f3f?w=600&h=600&fit=crop",
  "Garam Masala": "https://images.unsplash.com/photo-1608039829573-6882b4ee2f3f?w=600&h=600&fit=crop",
  "Cumin Seeds": "https://images.unsplash.com/photo-1608039829573-6882b4ee2f3f?w=600&h=600&fit=crop",
  "Honey": "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&h=600&fit=crop",
  
  // Beverages Category
  "Milk": "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&h=600&fit=crop",
  "Orange Juice": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&h=600&fit=crop",
  "Coffee": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&h=600&fit=crop",
  "Tea": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop",
  "Green Tea": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop",
  "Soft Drink": "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&h=600&fit=crop",
  "Mineral Water": "https://images.unsplash.com/photo-1548839140-5a941f90e73d?w=600&h=600&fit=crop",
  "Energy Drink": "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&h=600&fit=crop",
  
  // Snacks & Confectionery Category
  "Potato Chips": "https://images.unsplash.com/photo-1612929633736-8d8a5636dc86?w=600&h=600&fit=crop",
  "Cookies": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=600&fit=crop",
  "Chocolate Bar": "https://images.unsplash.com/photo-1606312619070-d48b4bc8b43b?w=600&h=600&fit=crop",
  "Nuts Mix": "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&h=600&fit=crop",
  "Namkeen": "https://images.unsplash.com/photo-1612929633736-8d8a5636dc86?w=600&h=600&fit=crop",
  "Biscuits": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=600&fit=crop",
  "Candies": "https://images.unsplash.com/photo-1606312619070-d48b4bc8b43b?w=600&h=600&fit=crop",
  "Dry Fruits": "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&h=600&fit=crop",
};

const updateProductImages = async () => {
  try {
    await mongoose.connect(process.env.MODNO_DB);
    console.log("Connected to MongoDB");

    let updatedCount = 0;
    
    for (const [title, imageUrl] of Object.entries(productImageUpdates)) {
      const result = await Products.updateMany(
        { title: title },
        { $set: { img: imageUrl } }
      );
      if (result.modifiedCount > 0) {
        updatedCount += result.modifiedCount;
        console.log(`Updated ${result.modifiedCount} product(s) with title: ${title}`);
      }
    }

    console.log(`\nTotal products updated: ${updatedCount}`);
    process.exit(0);
  } catch (error) {
    console.error("Error updating product images:", error);
    process.exit(1);
  }
};

updateProductImages();








