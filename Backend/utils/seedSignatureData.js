import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import Shop from "../models/shop.model.js";
import Item from "../models/item.model.js";

export const SIGNATURE_SHOP_NAME = "FoodBowl Signature Kitchen";

const OWNER_EMAIL = "owner@foodbowl.demo";
const DELIVERY_EMAIL = "delivery@foodbowl.demo";
const DEMO_PASSWORD = process.env.DEMO_USER_PASSWORD || "FoodBowl@123";

const SIGNATURE_ITEMS = [
  {
    name: "Margherita Pizza",
    price: 299,
    category: "Pizza",
    foodType: "veg",
    image: "https://images.unsplash.com/photo-1601924582971-c9d3f5b4d0c6?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Loaded Veggie Burger",
    price: 189,
    category: "Burgers",
    foodType: "veg",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Creamy White Sauce Pasta",
    price: 229,
    category: "Main Course",
    foodType: "veg",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Chocolate Ice Cream Sundae",
    price: 129,
    category: "Desserts",
    foodType: "veg",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Masala Fries",
    price: 99,
    category: "Snacks",
    foodType: "veg",
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Paneer Tikka",
    price: 249,
    category: "North Indian",
    foodType: "veg",
    image: "https://images.unsplash.com/photo-1604908176997-1251884b08a3?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Veg Hakka Noodles",
    price: 199,
    category: "Chinese",
    foodType: "veg",
    image: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Grilled Sandwich",
    price: 149,
    category: "Sandwiches",
    foodType: "veg",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  },
];

let seedPromise = null;

const runSeed = async () => {
  const hashedPassword = await bcrypt.hash(DEMO_PASSWORD, 10);

  // 1. Ensure demo owner exists
  let owner = await User.findOne({ email: OWNER_EMAIL });
  if (!owner) {
    owner = await User.create({
      fullName: "FoodBowl Kitchen Owner",
      email: OWNER_EMAIL,
      password: hashedPassword,
      mobile: "9876543210",
      role: "owner",
    });
  }

  // 2. Ensure demo delivery boy exists
  let deliveryBoy = await User.findOne({ email: DELIVERY_EMAIL });
  if (!deliveryBoy) {
    deliveryBoy = await User.create({
      fullName: "Rahul Verma",
      email: DELIVERY_EMAIL,
      password: hashedPassword,
      mobile: "9876543211",
      role: "deliveryBoy",
    });
  }

  // 3. Ensure signature shop exists
  let shop = await Shop.findOne({ name: SIGNATURE_SHOP_NAME });
  if (!shop) {
    shop = await Shop.create({
      name: SIGNATURE_SHOP_NAME,
      city: "Indore",
      state: "Madhya Pradesh",
      address: "FoodBowl Central Kitchen, Vijay Nagar",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
      owner: owner._id,
      items: [],
    });
  }

  // 4. Ensure all 8 signature items exist and are linked to the shop
  let shopModified = false;
  const shopItemIds = new Set((shop.items || []).map((id) => id.toString()));

  for (const data of SIGNATURE_ITEMS) {
    let item = await Item.findOne({ shop: shop._id, name: data.name });
    if (!item) {
      item = await Item.create({
        ...data,
        shop: shop._id,
      });
    }
    if (!shopItemIds.has(item._id.toString())) {
      shop.items.push(item._id);
      shopItemIds.add(item._id.toString());
      shopModified = true;
    }
  }

  if (shopModified) {
    await shop.save();
  }

  return shop;
};

export const seedSignatureData = async () => {
  try {
    if (!seedPromise) {
      seedPromise = runSeed().catch((err) => {
        console.error("signature seed error:", err.message || err);
        return null;
      }).finally(() => {
        seedPromise = null;
      });
    }
    return await seedPromise;
  } catch (error) {
    console.error("signature seed error:", error.message || error);
    return null;
  }
};
