import mongoose from "mongoose";
import dotenv from "dotenv";
import Products from "./models/Products.js";

dotenv.config();

const groceryProducts = [
  {
    title: "White Sugar",
    name: "White Sugar 1kg",
    desc: "Pure white granulated sugar, perfect for everyday use.",
    img: "https://glomark.lk/img/products/high/10328.jpg",
    price: { org: 330, mrp: 350, off: 5 },
    sizes: ["1kg", "2kg"],
    category: ["Pantry", "Sugar"],
  },
  {
    title: "Red Rice",
    name: "CIC Red Rice 1kg",
    desc: "Nutritious red raw rice, high in fiber.",
    img: "https://glomark.lk/img/products/high/10464.jpg",
    price: { org: 551, mrp: 551, off: 0 },
    sizes: ["1kg", "5kg"],
    category: ["Rice", "Pantry"],
  },
  {
    title: "Red Dhal",
    name: "My Choice Red Dhal 1kg",
    desc: "Premium quality red lentils (Masoor Dhal).",
    img: "https://www.kapruka.com/cdn-cgi/image/width=300,quality=85,format=auto/key/grocery003000.jpg",
    price: { org: 450, mrp: 450, off: 0 },
    sizes: ["500g", "1kg"],
    category: ["Pulses", "Pantry"],
  },
  {
    title: "Sunlight Soap",
    name: "Sunlight Care Soap 100g",
    desc: "Trusted household soap for laundry and cleaning.",
    img: "https://glomark.lk/img/products/high/10078.jpg",
    price: { org: 120, mrp: 120, off: 0 },
    sizes: ["100g", "120g"],
    category: ["Spices", "Laundry"],
  },
  {
    title: "Sunlight Detergent",
    name: "Sunlight Detergent Powder 1kg",
    desc: "Detergent powder for bright and clean clothes.",
    img: "https://glomark.lk/img/products/high/11488.jpg",
    price: { org: 320, mrp: 320, off: 0 },
    sizes: ["200g", "1kg"],
    category: ["Spices", "Laundry"],
  },
  {
    title: "Bio Clean",
    name: "Bio Clean Toilet Cleaner 500ml",
    desc: "Effective toilet bowl cleaner, removes stains.",
    img: "https://glomark.lk/img/products/high/9363.jpg",
    price: { org: 369, mrp: 430, off: 14 },
    sizes: ["500ml", "1L"],
    category: ["Spices", "Cleaning"],
  },
  {
    title: "Astra Baking",
    name: "Astra Baking Fat 1kg",
    desc: "High-quality baking fat for cakes and pastries.",
    img: "https://glomark.lk/img/products/high/10041.jpg",
    price: { org: 960, mrp: 1600, off: 40 },
    sizes: ["1kg"],
    category: ["Pantry", "Baking"],
  },
  {
    title: "Keeri Samba",
    name: "Araliya Keeri Samba 5kg",
    desc: "Premium Keeri Samba rice for special meals.",
    img: "https://glomark.lk/img/products/high/10461.jpg",
    price: { org: 1350, mrp: 1450, off: 6 },
    sizes: ["5kg"],
    category: ["Rice", "Pantry"],
  },
  {
    title: "Tomato Ketchup",
    name: "MD Tomato Sauce 400g",
    desc: "Rich tomato sauce to accompany your snacks.",
    img: "https://glomark.lk/img/products/high/10696.jpg",
    price: { org: 560, mrp: 560, off: 0 },
    sizes: ["200g", "400g"],
    category: ["Pantry", "Sauces"],
  },
  {
    title: "Soya Meat",
    name: "Lankasoy Chicken Flavour 90g",
    desc: "Textured vegetable protein, chicken flavour.",
    img: "https://glomark.lk/img/products/high/10532.jpg",
    price: { org: 130, mrp: 130, off: 0 },
    sizes: ["90g"],
    category: ["Pantry", "Dry Food"],
  },
  {
    title: "Coconut Milk",
    name: "Maggi Coconut Milk Powder 300g",
    desc: "Instant coconut milk powder for authentic taste.",
    img: "https://glomark.lk/img/products/high/10185.jpg",
    price: { org: 980, mrp: 980, off: 0 },
    sizes: ["150g", "300g"],
    category: ["Pantry", "Cooking Essentials"],
  },
  {
    title: "Milo",
    name: "Nestle Milo 400g",
    desc: "Chocolate malt beverage energy drink.",
    img: "https://glomark.lk/img/products/high/10178.jpg",
    price: { org: 1450, mrp: 1450, off: 0 },
    sizes: ["400g"],
    category: ["Beverages", "Pantry"],
  },
  {
    title: "Samaposha",
    name: "CBL Samaposha 200g",
    desc: "Nutritious pre-cooked cereal mix.",
    img: "https://glomark.lk/img/products/high/10196.jpg",
    price: { org: 238, mrp: 238, off: 0 },
    sizes: ["200g", "500g"],
    category: ["Pantry", "Cereals"],
  },
  {
    title: "Marie Biscuits",
    name: "Maliban Marie Biscuits 300g",
    desc: "Classic tea-time biscuit, light and crispy.",
    img: "https://glomark.lk/img/products/high/10134.jpg",
    price: { org: 300, mrp: 300, off: 0 },
    sizes: ["80g", "300g"],
    category: ["Pantry", "Snacks"],
  },
  {
    title: "Cream Cracker",
    name: "Munchee Cream Cracker 490g",
    desc: "Sugar-free crispy crackers.",
    img: "https://glomark.lk/img/products/high/10142.jpg",
    price: { org: 450, mrp: 450, off: 0 },
    sizes: ["190g", "490g"],
    category: ["Pantry", "Snacks"],
  },
  {
    title: "Mixed Fruit Jam",
    name: "Kist Mixed Fruit Jam 510g",
    desc: "Sweet jam made from tropical fruits.",
    img: "https://glomark.lk/img/products/high/10702.jpg",
    price: { org: 550, mrp: 550, off: 0 },
    sizes: ["300g", "510g"],
    category: ["Pantry", "Jams"],
  },
  {
    title: "Chilli Powder",
    name: "Wijaya Chilli Powder 100g",
    desc: "Spicy roasted chilli powder.",
    img: "https://glomark.lk/img/products/high/10360.jpg",
    price: { org: 250, mrp: 250, off: 0 },
    sizes: ["100g", "250g"],
    category: ["Pantry", "Spices"],
  },
  {
    title: "Curry Powder",
    name: "Wijaya Curry Powder 100g",
    desc: "Aromatic roasted curry powder.",
    img: "https://glomark.lk/img/products/high/10363.jpg",
    price: { org: 200, mrp: 200, off: 0 },
    sizes: ["100g"],
    category: ["Pantry", "Spices"],
  },
  {
    title: "Turmeric Powder",
    name: "Wijaya Turmeric Powder 50g",
    desc: "Pure turmeric powder for color and flavor.",
    img: "https://glomark.lk/img/products/high/10366.jpg",
    price: { org: 150, mrp: 150, off: 0 },
    sizes: ["50g", "100g"],
    category: ["Pantry", "Spices"],
  },
  {
    title: "Instant Noodles",
    name: "Maggie 2 Minute Noodles 72g",
    desc: "Quick and easy instant noodles.",
    img: "https://glomark.lk/img/products/high/10515.jpg",
    price: { org: 120, mrp: 120, off: 0 },
    sizes: ["72g"],
    category: ["Pantry", "Noodles"],
  },
  {
    title: "Kottu Mee",
    name: "Prima Kottu Mee Hot & Spicy 80g",
    desc: "Spicy instant noodles with seasoning oil.",
    img: "https://glomark.lk/img/products/high/10521.jpg",
    price: { org: 135, mrp: 135, off: 0 },
    sizes: ["80g"],
    category: ["Pantry", "Noodles"],
  },
  {
    title: "Mackerel",
    name: "Ocean Star Mackerel 425g",
    desc: "Canned mackerel in tomato sauce.",
    img: "https://glomark.lk/img/products/high/10260.jpg",
    price: { org: 550, mrp: 550, off: 0 },
    sizes: ["425g"],
    category: ["Pantry", "Canned Food"],
  },
  {
    title: "Cheese",
    name: "Happy Cow Cheese 8 Portions",
    desc: "Creamy cheese wedges, delicious on bread.",
    img: "https://glomark.lk/img/products/high/10006.jpg",
    price: { org: 990, mrp: 990, off: 0 },
    sizes: ["120g"],
    category: ["Chilled", "Dairy"],
  },
  {
    title: "Butter",
    name: "Highland Salted Butter 200g",
    desc: "Pure cow's milk butter, salted.",
    img: "https://glomark.lk/img/products/high/10034.jpg",
    price: { org: 850, mrp: 850, off: 0 },
    sizes: ["200g"],
    category: ["Chilled", "Dairy"],
  },
  {
    title: "Yoghurt",
    name: "Highland Yoghurt 80g",
    desc: "Fresh vanilla flavoured yoghurt.",
    img: "https://glomark.lk/img/products/high/10051.jpg",
    price: { org: 60, mrp: 60, off: 0 },
    sizes: ["80g"],
    category: ["Chilled", "Dairy"],
  },
  {
    title: "Fresh Milk",
    name: "Kotmale Fresh Milk 1L",
    desc: "UHT treated fresh full cream milk.",
    img: "https://glomark.lk/img/products/high/10015.jpg",
    price: { org: 450, mrp: 450, off: 0 },
    sizes: ["1L"],
    category: ["Dairy", "Beverages"],
  },
  {
    title: "Tea Leaves",
    name: "Watawala Tea 200g",
    desc: "Strong BOPF tea for a perfect cup.",
    img: "https://glomark.lk/img/products/high/10168.jpg",
    price: { org: 560, mrp: 560, off: 0 },
    sizes: ["200g"],
    category: ["Pantry", "Beverages"],
  },
  {
    title: "Dishwash Liquid",
    name: "Vim Dishwash Liquid 500ml",
    desc: "Lime scented liquid for sparkling dishes.",
    img: "https://glomark.lk/img/products/high/11497.jpg",
    price: { org: 350, mrp: 350, off: 0 },
    sizes: ["500ml"],
    category: ["Spices", "Cleaning"],
  },
  {
    title: "Toilet Cleaner",
    name: "Harpic Power Plus 750ml",
    desc: "Powerful toilet cleaner, kills 99.9% germs.",
    img: "https://glomark.lk/img/products/high/11388.jpg",
    price: { org: 600, mrp: 600, off: 0 },
    sizes: ["750ml"],
    category: ["Spices", "Cleaning"],
  },
  {
    title: "Toothpaste",
    name: "Signal Strong Teeth 120g",
    desc: "Toothpaste with calcium and fluoride.",
    img: "https://glomark.lk/img/products/high/11195.jpg",
    price: { org: 350, mrp: 350, off: 0 },
    sizes: ["120g"],
    category: ["Personal Care", "Oral Care"],
  },
  {
    title: "Body Soap",
    name: "Lifebuoy Total 10 Soap 100g",
    desc: "Germ protection soap for the whole family.",
    img: "https://glomark.lk/img/products/high/11075.jpg",
    price: { org: 130, mrp: 130, off: 0 },
    sizes: ["100g"],
    category: ["Personal Care", "Soap"],
  },
  {
    title: "Shampoo",
    name: "Sunsilk Black Shine 180ml",
    desc: "Shampoo for long and shiny black hair.",
    img: "https://glomark.lk/img/products/high/11100.jpg",
    price: { org: 650, mrp: 650, off: 0 },
    sizes: ["180ml"],
    category: ["Personal Care", "Hair Care"],
  },
  {
    title: "Mosquito Coil",
    name: "Ninja Mosquito Coils 10s",
    desc: "Effective protection against mosquitoes.",
    img: "https://glomark.lk/img/products/high/11440.jpg",
    price: { org: 180, mrp: 180, off: 0 },
    sizes: ["10 Pack"],
    category: ["Spices", "Pest Control"],
  },
  {
    title: "Matches",
    name: "Soorya Wax Matches",
    desc: "Standard wax matchbox.",
    img: "https://glomark.lk/img/products/high/11463.jpg",
    price: { org: 20, mrp: 20, off: 0 },
    sizes: ["1 Box"],
    category: ["Spices", "Essentials"],
  },
  {
    title: "Cordial",
    name: "MD Mixed Fruit Cordial 750ml",
    desc: "Refreshing mixed fruit cordial concentrate.",
    img: "https://glomark.lk/img/products/high/10660.jpg",
    price: { org: 850, mrp: 850, off: 0 },
    sizes: ["750ml"],
    category: ["Beverages", "Juices"],
  },
  {
    title: "Ginger Beer",
    name: "EGB Ginger Beer 1.5L",
    desc: "Elephant House Ginger Beer, Sri Lanka's favourite.",
    img: "https://glomark.lk/img/products/high/10602.jpg",
    price: { org: 450, mrp: 450, off: 0 },
    sizes: ["1.5L"],
    category: ["Beverages", "Soft Drinks"],
  },
  {
    title: "Salt",
    name: "Prima Table Salt 400g",
    desc: "Iodized table salt for cooking.",
    img: "https://glomark.lk/img/products/high/10398.jpg",
    price: { org: 90, mrp: 90, off: 0 },
    sizes: ["400g"],
    category: ["Pantry", "Cooking Essentials"],
  },
  {
    title: "Cooking Oil",
    name: "Fortune Coconut Oil 1L",
    desc: "Pure white coconut oil for frying.",
    img: "https://glomark.lk/img/products/high/10415.jpg",
    price: { org: 1100, mrp: 1100, off: 0 },
    sizes: ["1L"],
    category: ["Pantry", "Oils"],
  },
  {
    title: "Papadam",
    name: "Harischandra Papadam 80g",
    desc: "Crispy papadams, a lunch essential.",
    img: "https://glomark.lk/img/products/high/10545.jpg",
    price: { org: 100, mrp: 100, off: 0 },
    sizes: ["80g"],
    category: ["Pantry", "Dry Food"],
  },
  {
    title: "Chickpeas",
    name: "Chickpeas (Kadala) 1kg",
    desc: "Nutritious chickpeas for boiling or curry.",
    img: "https://glomark.lk/img/products/high/10292.jpg",
    price: { org: 650, mrp: 650, off: 0 },
    sizes: ["1kg"],
    category: ["Pulses", "Pantry"],
  },
  {
    title: "Green Gram",
    name: "Green Gram (Mung) 1kg",
    desc: "Green mung beans, healthy and filling.",
    img: "https://glomark.lk/img/products/high/10295.jpg",
    price: { org: 800, mrp: 800, off: 0 },
    sizes: ["1kg"],
    category: ["Pulses", "Pantry"],
  },
  {
    title: "Potatoes",
    name: "Potatoes (Ala) 1kg",
    desc: "Fresh potatoes for curry or frying.",
    img: "https://glomark.lk/img/products/high/10892.jpg",
    price: { org: 400, mrp: 400, off: 0 },
    sizes: ["1kg"],
    category: ["Vegetables", "Fresh"],
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MODNO_DB);
    console.log("Connected to MongoDB");

    // Clear all existing products
    await Products.deleteMany({});
    console.log("Cleared all existing products");

    // Insert new products
    const insertedProducts = await Products.insertMany(groceryProducts);
    console.log(`Successfully inserted ${insertedProducts.length} products`);

    // Display categories summary
    const categoryCounts = {};
    groceryProducts.forEach((product) => {
      product.category.forEach((cat) => {
        categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
      });
    });

    console.log("\nProducts added by category:");
    Object.entries(categoryCounts).forEach(([category, count]) => {
      console.log(`  ${category}: ${count} products`);
    });

    process.exit(0);
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();
