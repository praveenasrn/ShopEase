import { Router } from "express";
import { Product } from "../models/Product.js";
import { authenticate, requireAdmin, type AuthRequest } from "../middleware/auth.js";

const router = Router();

function formatProduct(p: InstanceType<typeof Product>) {
  return {
    id: p._id.toString(),
    name: p.name,
    description: p.description,
    price: p.price,
    category: p.category,
    image: p.image,
    stock: p.stock,
    rating: p.rating,
    numReviews: p.numReviews,
    createdAt: p.createdAt,
  };
}

router.get("/", async (req, res) => {
  try {
    const { search, category, page = "1", limit = "12" } = req.query as Record<string, string>;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const filter: Record<string, unknown> = {};
    if (search) {
      filter["$or"] = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
    if (category) {
      filter["category"] = category;
    }

    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter).skip(skip).limit(limitNum).sort({ createdAt: -1 });

    res.json({
      products: products.map(formatProduct),
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params["id"]);
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.json(formatProduct(product));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", authenticate, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { name, description, price, category, image, stock } = req.body;
    const product = new Product({ name, description, price, category, image, stock });
    await product.save();
    res.status(201).json(formatProduct(product));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/:id", authenticate, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params["id"], req.body, { new: true });
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.json(formatProduct(product));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:id", authenticate, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params["id"]);
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
