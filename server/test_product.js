
import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/productmodel.js";

dotenv.config();

// ========================================
// GROUP 1: AUDIO PRODUCT NAMES
// ========================================

const products_name_list = [
  "Wireless Noise-Canceling Headphones",
  "Pro Studio Wireless Earbuds",
  "Blaster Waterproof Bluetooth Speaker",
  "Premium RGB Soundbar System",
  "Over-Ear Wired Studio Monitor"
];

// ========================================
// IMAGE PATH FUNCTION
// ========================================

function find_image_path(name) {
  return `/images/${name}.jpg`;
}

// ========================================
// 40 DUMMY PRODUCTS
// ========================================

const products = [

  // GROUP 1: AUDIO

  {
    id: 1,
    name: products_name_list[0],
    price: 29.99,
    brand: "SonicWave",
    category: "audio",
    color: "Matte Black",
    warranty: "1 Year",
    image: find_image_path(products_name_list[0])
  },
  {
    id: 2,
    name: products_name_list[1],
    price: 19.99,
    brand: "SonicWave",
    category: "audio",
    color: "Pearl White",
    warranty: "1 Year",
    image: find_image_path(products_name_list[1])
  },
  {
    id: 3,
    name: products_name_list[2],
    price: 45.00,
    brand: "SonicWave",
    category: "audio",
    color: "Neon Red",
    warranty: "1 Year",
    image: find_image_path(products_name_list[2])
  },
  {
    id: 4,
    name: products_name_list[3],
    price: 129.99,
    brand: "SonicWave",
    category: "audio",
    color: "Charcoal Grey",
    warranty: "2 Years",
    image: find_image_path(products_name_list[3])
  },
  {
    id: 5,
    name: products_name_list[4],
    price: 59.99,
    brand: "AudioMax",
    category: "audio",
    color: "Classic Black",
    warranty: "1 Year",
    image: find_image_path(products_name_list[4])
  },

  // GROUP 2: TECH WEARABLES

  {
    id: 6,
    name: "Minimalist Smart Watch Series 5",
    price: 49.99,
    brand: "Chronos",
    category: "wearables",
    color: "Silver Smoke",
    warranty: "2 Years",
    image: find_image_path("Minimalist Smart Watch Series 5")
  },
  {
    id: 7,
    name: "Active Fitness Tracker Band",
    price: 24.99,
    brand: "Chronos",
    category: "wearables",
    color: "Charcoal Black",
    warranty: "1 Year",
    image: find_image_path("Active Fitness Tracker Band")
  },
  {
    id: 8,
    name: "Classic Hybrid Luxury Watch",
    price: 79.99,
    brand: "Chronos",
    category: "wearables",
    color: "Navy Suede",
    warranty: "2 Years",
    image: find_image_path("Classic Hybrid Luxury Watch")
  },
  {
    id: 9,
    name: "Titanium Sports Rugged Smartwatch",
    price: 149.99,
    brand: "ApexWear",
    category: "wearables",
    color: "Safety Orange",
    warranty: "2 Years",
    image: find_image_path("Titanium Sports Rugged Smartwatch")
  },
  {
    id: 10,
    name: "Smart Ring Health Monitor",
    price: 199.99,
    brand: "ApexWear",
    category: "wearables",
    color: "Glossy Gold",
    warranty: "1 Year",
    image: find_image_path("Smart Ring Health Monitor")
  },

  // GROUP 3: INPUT PERIPHERALS

  {
    id: 11,
    name: "RGB Mechanical Gaming Keyboard",
    price: 89.99,
    brand: "ClickyTech",
    category: "peripherals",
    color: "Stealth Black",
    warranty: "1 Year",
    image: find_image_path("RGB Mechanical Gaming Keyboard")
  },
  {
    id: 12,
    name: "Ergonomic Wireless Gaming Mouse",
    price: 39.99,
    brand: "ClickyTech",
    category: "peripherals",
    color: "Neon Blue",
    warranty: "1 Year",
    image: find_image_path("Ergonomic Wireless Gaming Mouse")
  },
  {
    id: 13,
    name: "Pro Gaming XL Extended Desk Mat",
    price: 15.50,
    brand: "ClickyTech",
    category: "peripherals",
    color: "Matrix Gray",
    warranty: "6 Months",
    image: find_image_path("Pro Gaming XL Extended Desk Mat")
  },
  {
    id: 14,
    name: "4K Ultra-HD Webcam with Ring Light",
    price: 69.99,
    brand: "StreamGear",
    category: "peripherals",
    color: "Dark Metal",
    warranty: "1 Year",
    image: find_image_path("4K Ultra-HD Webcam with Ring Light")
  },
  {
    id: 15,
    name: "USB Condenser Podcast Microphone",
    price: 74.99,
    brand: "StreamGear",
    category: "peripherals",
    color: "Vader Black",
    warranty: "2 Years",
    image: find_image_path("USB Condenser Podcast Microphone")
  },

  // GROUP 4: TRAVEL GEAR

  {
    id: 16,
    name: "Water-Resistant Canvas Backpack",
    price: 34.99,
    brand: "TrailBlazer",
    category: "gear",
    color: "Olive Green",
    warranty: "1 Year",
    image: find_image_path("Water-Resistant Canvas Backpack")
  },
  {
    id: 17,
    name: "Premium Polarized Sunglasses",
    price: 19.99,
    brand: "LuxeShade",
    category: "gear",
    color: "Gold Mirror",
    warranty: "6 Months",
    image: find_image_path("Premium Polarized Sunglasses")
  },
  {
    id: 18,
    name: "Classic Minimalist Leather Wallet",
    price: 24.50,
    brand: "Hide & Stitch",
    category: "gear",
    color: "Tan Brown",
    warranty: "1 Year",
    image: find_image_path("Classic Minimalist Leather Wallet")
  },
  {
    id: 19,
    name: "Hard-Shell Spinner Suitcase",
    price: 110.00,
    brand: "TrailBlazer",
    category: "gear",
    color: "Crimson Red",
    warranty: "3 Years",
    image: find_image_path("Hard-Shell Spinner Suitcase")
  },
  {
    id: 20,
    name: "Tactical Multi-tool Pocket Knife",
    price: 22.99,
    brand: "TrailBlazer",
    category: "gear",
    color: "Gunmetal Gray",
    warranty: "Lifetime",
    image: find_image_path("Tactical Multi-tool Pocket Knife")
  },

  // GROUP 5: MOBILES AND TABLETS

  {
    id: 21,
    name: "ZetaPhone Pro Max 5G",
    price: 799.99,
    brand: "ZetaTech",
    category: "mobiles",
    color: "Titanium Blue",
    warranty: "1 Year",
    image: find_image_path("ZetaPhone Pro Max 5G")
  },
  {
    id: 22,
    name: "ZetaPad Lite 10-inch Tablet",
    price: 249.99,
    brand: "ZetaTech",
    category: "mobiles",
    color: "Space Gray",
    warranty: "1 Year",
    image: find_image_path("ZetaPad Lite 10-inch Tablet")
  },
  {
    id: 23,
    name: "MagSafe Fast Charging Power Bank",
    price: 29.99,
    brand: "VoltCharge",
    category: "mobiles",
    color: "Matte White",
    warranty: "6 Months",
    image: find_image_path("MagSafe Fast Charging Power Bank")
  },
  {
    id: 24,
    name: "Universal Desktop Phone Stand",
    price: 12.99,
    brand: "VoltCharge",
    category: "mobiles",
    color: "Midnight Black",
    warranty: "None",
    image: find_image_path("Universal Desktop Phone Stand")
  },
  {
    id: 25,
    name: "Premium Leather Phone Case",
    price: 19.99,
    brand: "Hide & Stitch",
    category: "mobiles",
    color: "Forest Green",
    warranty: "6 Months",
    image: find_image_path("Premium Leather Phone Case")
  },

  // GROUP 6: HOME AND KITCHEN APPLIANCES

  {
    id: 26,
    name: "Retro Countertop Air Fryer XL",
    price: 89.99,
    brand: "ChefKits",
    category: "appliances",
    color: "Cream White",
    warranty: "2 Years",
    image: find_image_path("Retro Countertop Air Fryer XL")
  },
  {
    id: 27,
    name: "Programmable Drip Coffee Maker",
    price: 49.99,
    brand: "BrewMaster",
    category: "appliances",
    color: "Brushed Steel",
    warranty: "1 Year",
    image: find_image_path("Programmable Drip Coffee Maker")
  },
  {
    id: 28,
    name: "Smart LED Air Purifier",
    price: 119.99,
    brand: "PureAir",
    category: "appliances",
    color: "Arctic White",
    warranty: "2 Years",
    image: find_image_path("Smart LED Air Purifier")
  },
  {
    id: 29,
    name: "Electric Gooseneck Tea Kettle",
    price: 39.99,
    brand: "BrewMaster",
    category: "appliances",
    color: "Matte Black",
    warranty: "1 Year",
    image: find_image_path("Electric Gooseneck Tea Kettle")
  },
  {
    id: 30,
    name: "High-Speed Nutrient Blender",
    price: 65.00,
    brand: "ChefKits",
    category: "appliances",
    color: "Silver Slate",
    warranty: "1 Year",
    image: find_image_path("High-Speed Nutrient Blender")
  },

  // GROUP 7: FASHION DRESSES

  {
    id: 31,
    name: "Vintage Floral Summer Dress",
    price: 39.99,
    brand: "ZaraVibe",
    category: "dress",
    color: "Blush Rose",
    warranty: "None",
    image: find_image_path("Vintage Floral Summer Dress")
  },
  {
    id: 32,
    name: "Elegant Satin Evening Gown",
    price: 85.50,
    brand: "LuxeWear",
    category: "dress",
    color: "Emerald Green",
    warranty: "None",
    image: find_image_path("Elegant Satin Evening Gown")
  },
  {
    id: 33,
    name: "Casual Denim Shirt Dress",
    price: 29.99,
    brand: "ZaraVibe",
    category: "dress",
    color: "Indigo Wash",
    warranty: "None",
    image: find_image_path("Casual Denim Shirt Dress")
  },
  {
    id: 34,
    name: "Classic Pleated A-Line Dress",
    price: 45.00,
    brand: "LuxeWear",
    category: "dress",
    color: "Midnight Navy",
    warranty: "None",
    image: find_image_path("Classic Pleated A-Line Dress")
  },
  {
    id: 35,
    name: "Boho Linen Maxi Dress",
    price: 42.00,
    brand: "TrailBlazer",
    category: "dress",
    color: "Oatmeal Beige",
    warranty: "None",
    image: find_image_path("Boho Linen Maxi Dress")
  },

  // GROUP 8: FINE JEWELLERY

  {
    id: 36,
    name: "14K Gold Plated Chain Necklace",
    price: 55.00,
    brand: "AuraGlow",
    category: "jewellery",
    color: "Polished Gold",
    warranty: "6 Months",
    image: find_image_path("14K Gold Plated Chain Necklace")
  },
  {
    id: 37,
    name: "Minimalist Silver Stacking Rings",
    price: 25.00,
    brand: "AuraGlow",
    category: "jewellery",
    color: "Sterling Silver",
    warranty: "None",
    image: find_image_path("Minimalist Silver Stacking Rings")
  },
  {
    id: 38,
    name: "Classic Diamond Stud Earrings",
    price: 149.99,
    brand: "VividGem",
    category: "jewellery",
    color: "Crystal Clear",
    warranty: "2 Years",
    image: find_image_path("Classic Diamond Stud Earrings")
  },
  {
    id: 39,
    name: "Natural Freshwater Pearl Bracelet",
    price: 48.00,
    brand: "VividGem",
    category: "jewellery",
    color: "Ivory White",
    warranty: "1 Year",
    image: find_image_path("Natural Freshwater Pearl Bracelet")
  },
  {
    id: 40,
    name: "Boho Layered Turquoise Anklet",
    price: 18.50,
    brand: "AuraGlow",
    category: "jewellery",
    color: "Sky Blue",
    warranty: "None",
    image: find_image_path("Boho Layered Turquoise Anklet")
  }

];

// ========================================
// INSERT PRODUCTS INTO MONGODB
// ========================================

const seedProducts = async () => {
  try {

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env file");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    const formattedProducts = products.map((product) => ({
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      brand: product.brand,
      category: product.category,
      color: product.color,
      warranty: product.warranty,
      image: product.image
    }));

    const savedProducts = await Product.insertMany(
      formattedProducts
    );

    console.log(
      `${savedProducts.length} products inserted successfully`
    );

  } catch (error) {

    console.error("Error inserting products:", error);

  } finally {

    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log("MongoDB disconnected");
    }

  }
};

seedProducts();
