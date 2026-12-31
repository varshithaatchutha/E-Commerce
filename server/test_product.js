
import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/productmodel.js";

dotenv.config();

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
    name: "Wireless Noise-Canceling Headphones",
    price: 2499.00,
    brand: "SonicWave",
    category: "audio",
    color: "Beige",
    warranty: "1 Year",
    image: find_image_path("Wireless Noise-Canceling Headphones")
  },
  {
    id: 2,
    name: "Pro Studio Wireless Earbuds",
    price: 1999.00,
    brand: "SonicWave",
    category: "audio",
    color: "Pearl White",
    warranty: "1 Year",
    image: find_image_path("Pro Studio Wireless Earbuds")
  },
  {
    id: 3,
    name: "Blaster Waterproof Bluetooth Speaker",
    price: 3499.00,
    brand: "SonicWave",
    category: "audio",
    color: "Black with Red Accents",
    warranty: "1 Year",
    image: find_image_path("Blaster Waterproof Bluetooth Speaker")
  },
  {
    id: 4,
    name: "Premium RGB Soundbar System",
    price: 8999.00,
    brand: "SonicWave",
    category: "audio",
    color: "Charcoal Grey",
    warranty: "1 Year",
    image: find_image_path("Premium RGB Soundbar System")
  },
  {
    id: 5,
    name: "Over-Ear Wired Studio Monitor",
    price: 4999.00,
    brand: "AudioMax",
    category: "audio",
    color: "Classic Black",
    warranty: "1 Year",
    image: find_image_path("Over-Ear Wired Studio Monitor")
  },

  // GROUP 2: TECH WEARABLES

  {
    id: 6,
    name: "Minimalist Smart Watch Series 5",
    price: 4999.00,
    brand: "Chronos",
    category: "wearables",
    color: "Black",
    warranty: "1 Year",
    image: find_image_path("Minimalist Smart Watch Series 5")
  },
  {
    id: 7,
    name: "Active Fitness Tracker Band",
    price: 1999.00,
    brand: "Chronos",
    category: "wearables",
    color: "Charcoal Black",
    warranty: "1 Year",
    image: find_image_path("Active Fitness Tracker Band")
  },
  {
    id: 8,
    name: "Classic Hybrid Luxury Watch",
    price: 7999.00,
    brand: "Chronos",
    category: "wearables",
    color: "Navy Blue",
    warranty: "1 Year",
    image: find_image_path("Classic Hybrid Luxury Watch")
  },
  {
    id: 9,
    name: "Titanium Sports Rugged Smartwatch",
    price: 12999.00,
    brand: "ApexWear",
    category: "wearables",
    color: "Blue",
    warranty: "1 Year",
    image: find_image_path("Titanium Sports Rugged Smartwatch")
  },
  {
    id: 10,
    name: "Smart Ring Health Monitor",
    price: 9999.00,
    brand: "ApexWear",
    category: "wearables",
    color: "Black",
    warranty: "1 Year",
    image: find_image_path("Smart Ring Health Monitor")
  },

  // GROUP 3: INPUT PERIPHERALS

  {
    id: 11,
    name: "RGB Mechanical Gaming Keyboard",
    price: 5499.00,
    brand: "ClickyTech",
    category: "peripherals",
    color: "Black with RGB Lighting",
    warranty: "1 Year",
    image: find_image_path("RGB Mechanical Gaming Keyboard")
  },
  {
    id: 12,
    name: "Ergonomic Wireless Gaming Mouse",
    price: 2499.00,
    brand: "ClickyTech",
    category: "peripherals",
    color: "Matte Black",
    warranty: "1 Year",
    image: find_image_path("Ergonomic Wireless Gaming Mouse")
  },
  {
    id: 13,
    name: "Pro Gaming XL Extended Desk Mat",
    price: 799.00,
    brand: "ClickyTech",
    category: "peripherals",
    color: "Black and Grey",
    warranty: "6 Months",
    image: find_image_path("Pro Gaming XL Extended Desk Mat")
  },
  {
    id: 14,
    name: "4K Ultra-HD Webcam with Ring Light",
    price: 3999.00,
    brand: "StreamGear",
    category: "peripherals",
    color: "Black",
    warranty: "1 Year",
    image: find_image_path("4K Ultra-HD Webcam with Ring Light")
  },
  {
    id: 15,
    name: "USB Condenser Podcast Microphone",
    price: 4499.00,
    brand: "StreamGear",
    category: "peripherals",
    color: "Matte Black",
    warranty: "1 Year",
    image: find_image_path("USB Condenser Podcast Microphone")
  },

  // GROUP 4: TRAVEL GEAR

  {
    id: 16,
    name: "Water-Resistant Canvas Backpack",
    price: 1499.00,
    brand: "TrailBlazer",
    category: "gear",
    color: "Light Pink",
    warranty: "1 Year",
    image: find_image_path("Water-Resistant Canvas Backpack")
  },
  {
    id: 17,
    name: "Premium Polarized Sunglasses",
    price: 1299.00,
    brand: "LuxeShade",
    category: "gear",
    color: "Black with Gold Mirror Lenses",
    warranty: "6 Months",
    image: find_image_path("Premium Polarized Sunglasses")
  },
  {
    id: 18,
    name: "Classic Minimalist Leather Wallet",
    price: 999.00,
    brand: "Hide & Stitch",
    category: "gear",
    color: "Tan Brown",
    warranty: "6 Months",
    image: find_image_path("Classic Minimalist Leather Wallet")
  },
  {
    id: 19,
    name: "Hard-Shell Spinner Suitcase",
    price: 5499.00,
    brand: "TrailBlazer",
    category: "gear",
    color: "Crimson Red",
    warranty: "3 Years",
    image: find_image_path("Hard-Shell Spinner Suitcase")
  },
  {
    id: 20,
    name: "Compact Stainless-Steel Travel Multi-tool",
    price: 1999.00,
    brand: "TrailBlazer",
    category: "gear",
    color: "Stainless Steel",
    warranty: "1 Year",
    image: find_image_path("Compact Stainless-Steel Travel Multi-tool")
  },

  // GROUP 5: MOBILES AND TABLETS

  {
    id: 21,
    name: "iPhone 15 Pro Max 256GB 5G",
    price: 159900.00,
    brand: "Apple",
    category: "mobiles",
    color: "Natural Titanium",
    warranty: "1 Year",
    image: find_image_path("iPhone 15 Pro Max 256GB 5G")
  },
  {
    id: 22,
    name: "ZetaPad Lite 10-inch Tablet",
    price: 14999.00,
    brand: "ZetaTech",
    category: "mobiles",
    color: "Space Grey",
    warranty: "1 Year",
    image: find_image_path("ZetaPad Lite 10-inch Tablet")
  },
  {
    id: 23,
    name: "MagSafe Fast Charging Power Bank",
    price: 2999.00,
    brand: "VoltCharge",
    category: "mobiles",
    color: "Matte Black",
    warranty: "6 Months",
    image: find_image_path("MagSafe Fast Charging Power Bank")
  },
  {
    id: 24,
    name: "Universal Desktop Phone Stand",
    price: 399.00,
    brand: "VoltCharge",
    category: "mobiles",
    color: "Midnight Black",
    warranty: "None",
    image: find_image_path("Universal Desktop Phone Stand")
  },
  {
    id: 25,
    name: "Premium Leather Phone Case",
    price: 999.00,
    brand: "Hide & Stitch",
    category: "mobiles",
    color: "Tan Brown",
    warranty: "6 Months",
    image: find_image_path("Premium Leather Phone Case")
  },

  // GROUP 6: HOME AND KITCHEN APPLIANCES

  {
    id: 26,
    name: "Retro Countertop Air Fryer XL",
    price: 6999.00,
    brand: "ChefKits",
    category: "appliances",
    color: "Cream White",
    warranty: "1 Year",
    image: find_image_path("Retro Countertop Air Fryer XL")
  },
  {
    id: 27,
    name: "Programmable Drip Coffee Maker",
    price: 3499.00,
    brand: "BrewMaster",
    category: "appliances",
    color: "Black",
    warranty: "1 Year",
    image: find_image_path("Programmable Drip Coffee Maker")
  },
  {
    id: 28,
    name: "Smart LED Air Purifier",
    price: 8999.00,
    brand: "PureAir",
    category: "appliances",
    color: "Arctic White",
    warranty: "1 Year",
    image: find_image_path("Smart LED Air Purifier")
  },
  {
    id: 29,
    name: "Electric Gooseneck Tea Kettle",
    price: 2499.00,
    brand: "BrewMaster",
    category: "appliances",
    color: "Matte Black",
    warranty: "1 Year",
    image: find_image_path("Electric Gooseneck Tea Kettle")
  },
  {
    id: 30,
    name: "High-Speed Nutrient Blender",
    price: 3999.00,
    brand: "ChefKits",
    category: "appliances",
    color: "Silver",
    warranty: "1 Year",
    image: find_image_path("High-Speed Nutrient Blender")
  },

  // GROUP 7: FASHION DRESSES

  {
    id: 31,
    name: "Vintage Floral Summer Dress",
    price: 1999.00,
    brand: "ZaraVibe",
    category: "dress",
    color: "Yellow",
    warranty: "None",
    image: find_image_path("Vintage Floral Summer Dress")
  },
  {
    id: 32,
    name: "Elegant Satin Evening Gown",
    price: 4999.00,
    brand: "LuxeWear",
    category: "dress",
    color: "White",
    warranty: "None",
    image: find_image_path("Elegant Satin Evening Gown")
  },
  {
    id: 33,
    name: "Casual Denim Shirt Dress",
    price: 1499.00,
    brand: "ZaraVibe",
    category: "dress",
    color: "Indigo Blue",
    warranty: "None",
    image: find_image_path("Casual Denim Shirt Dress")
  },
  {
    id: 34,
    name: "Classic Pleated A-Line Dress",
    price: 2299.00,
    brand: "LuxeWear",
    category: "dress",
    color: "Dark Brown",
    warranty: "None",
    image: find_image_path("Classic Pleated A-Line Dress")
  },
  {
    id: 35,
    name: "Boho Linen Maxi Dress",
    price: 2799.00,
    brand: "TrailBlazer",
    category: "dress",
    color: "Sage Green",
    warranty: "None",
    image: find_image_path("Boho Linen Maxi Dress")
  },

  // GROUP 8: FINE JEWELLERY

  {
    id: 36,
    name: "14K Gold Plated Chain Necklace",
    price: 1299.00,
    brand: "AuraGlow",
    category: "jewellery",
    color: "Gold",
    warranty: "6 Months",
    image: find_image_path("14K Gold Plated Chain Necklace")
  },
  {
    id: 37,
    name: "Minimalist Silver Stacking Rings",
    price: 799.00,
    brand: "AuraGlow",
    category: "jewellery",
    color: "Silver",
    warranty: "6 Months",
    image: find_image_path("Minimalist Silver Stacking Rings")
  },
  {
    id: 38,
    name: "Classic Cubic Zirconia Stud Earrings",
    price: 899.00,
    brand: "VividGem",
    category: "jewellery",
    color: "Silver",
    warranty: "6 Months",
    image: find_image_path("Classic Cubic Zirconia Stud Earrings")
  },
  {
    id: 39,
    name: "Natural Freshwater Pearl Bracelet",
    price: 1499.00,
    brand: "VividGem",
    category: "jewellery",
    color: "Gold,Light Brown",
    warranty: "6 Months",
    image: find_image_path("Natural Freshwater Pearl Bracelet")
  },
  {
    id: 40,
    name: "Boho Layered Turquoise Anklet",
    price: 499.00,
    brand: "AuraGlow",
    category: "jewellery",
    color: "Turquoise Blue",
    warranty: "6 Months",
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

    const operations = formattedProducts.map((product) => ({
      updateOne: {
        filter: { productId: product.productId },
        update: { $set: product },
        upsert: true
      }
    }));

    const result = await Product.bulkWrite(operations);

    console.log(`${result.upsertedCount} products inserted`);
    console.log(`${result.modifiedCount} products updated`);

  } catch (error) {
    console.error("Error seeding products:", error);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log("MongoDB disconnected");
    }
  }
};

seedProducts();