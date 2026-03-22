import mongoose from "mongoose";
import { Product } from "./models/Product.js";
import { User } from "./models/User.js";

const SAMPLE_PRODUCTS = [
  {
    name: "Wireless Noise-Cancelling Headphones",
    description: "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality.",
    price: 299.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    stock: 45,
    rating: 4.8,
    numReviews: 128,
  },
  {
    name: "Smart Watch Pro",
    description: "Track your fitness, monitor your health, and stay connected with this advanced smartwatch featuring GPS and heart rate monitoring.",
    price: 399.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    stock: 32,
    rating: 4.6,
    numReviews: 95,
  },
  {
    name: "Running Shoes Pro",
    description: "Lightweight and breathable running shoes with advanced cushioning technology for maximum comfort on any terrain.",
    price: 129.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    stock: 78,
    rating: 4.7,
    numReviews: 204,
  },
  {
    name: "Classic Leather Jacket",
    description: "Genuine leather jacket with a timeless design, perfect for any occasion. Features multiple pockets and a comfortable fit.",
    price: 249.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
    stock: 20,
    rating: 4.5,
    numReviews: 67,
  },
  {
    name: "The Art of Programming",
    description: "A comprehensive guide to software engineering principles, algorithms, and best practices for modern developers.",
    price: 49.99,
    category: "Books",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&q=80",
    stock: 150,
    rating: 4.9,
    numReviews: 312,
  },
  {
    name: "Minimalist Desk Lamp",
    description: "Modern LED desk lamp with adjustable brightness, color temperature control, and USB charging port. Perfect for home or office.",
    price: 79.99,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80",
    stock: 60,
    rating: 4.4,
    numReviews: 89,
  },
  {
    name: "Yoga Mat Premium",
    description: "Extra-thick non-slip yoga mat made from eco-friendly materials. Includes carry strap and alignment lines.",
    price: 59.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925228080-7a14b5ead6ad?w=500&q=80",
    stock: 90,
    rating: 4.7,
    numReviews: 156,
  },
  {
    name: "Mechanical Keyboard",
    description: "Compact TKL mechanical keyboard with RGB backlighting, tactile switches, and aluminum build. Great for gaming and typing.",
    price: 149.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1586932889534-18e8ad1a0af5?w=500&q=80",
    stock: 38,
    rating: 4.6,
    numReviews: 143,
  },
  {
    name: "Organic Face Serum",
    description: "Vitamin C brightening serum with hyaluronic acid. Reduces dark spots, hydrates deeply, and promotes youthful glow.",
    price: 39.99,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500&q=80",
    stock: 120,
    rating: 4.5,
    numReviews: 231,
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Double-walled vacuum insulated bottle keeps drinks cold 24 hours, hot 12 hours. BPA-free and eco-friendly.",
    price: 34.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80",
    stock: 200,
    rating: 4.8,
    numReviews: 418,
  },
  {
    name: "Wireless Charging Pad",
    description: "Fast 15W wireless charger compatible with all Qi-enabled devices. Slim design with LED indicator.",
    price: 29.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1618577608401-48a9e66aba60?w=500&q=80",
    stock: 85,
    rating: 4.3,
    numReviews: 72,
  },
  {
    name: "Linen Throw Blanket",
    description: "Soft and cozy linen throw blanket, perfect for the couch or bedroom. Machine washable and available in multiple colors.",
    price: 69.99,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=80",
    stock: 55,
    rating: 4.6,
    numReviews: 108,
  },
];

export async function seedDatabase() {
  try {
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(SAMPLE_PRODUCTS);
      console.log(`Seeded ${SAMPLE_PRODUCTS.length} products`);
    }

    const adminEmail = "admin@shopease.com";
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const admin = new User({
        name: "Admin",
        email: adminEmail,
        password: "admin123456",
        role: "admin",
      });
      await admin.save();
      console.log("Admin user created: admin@shopease.com / admin123456");
    }
  } catch (err) {
    console.error("Seed error:", err);
  }
}
