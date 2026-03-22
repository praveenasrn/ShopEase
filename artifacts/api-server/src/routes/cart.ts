import { Router } from "express";
import { Cart } from "../models/Cart.js";
import { Product } from "../models/Product.js";
import { authenticate, type AuthRequest } from "../middleware/auth.js";

const router = Router();

async function buildCartResponse(userId: string) {
  const cart = await Cart.findOne({ user: userId }).populate("items.product");
  if (!cart) {
    return { items: [], total: 0 };
  }

  let total = 0;
  const items = cart.items.map((item) => {
    const product = item.product as InstanceType<typeof Product>;
    const subtotal = product.price * item.quantity;
    total += subtotal;
    return {
      product: {
        id: product._id.toString(),
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        image: product.image,
        stock: product.stock,
        rating: product.rating,
        numReviews: product.numReviews,
        createdAt: product.createdAt,
      },
      quantity: item.quantity,
    };
  });

  return { items, total };
}

router.get("/", authenticate, async (req: AuthRequest, res) => {
  try {
    const cartData = await buildCartResponse(req.user!.id);
    res.json(cartData);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", authenticate, async (req: AuthRequest, res) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId || !quantity || quantity < 1) {
      res.status(400).json({ message: "Invalid product or quantity" });
      return;
    }

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    let cart = await Cart.findOne({ user: req.user!.id });
    if (!cart) {
      cart = new Cart({ user: req.user!.id, items: [] });
    }

    const existingIdx = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (existingIdx > -1) {
      cart.items[existingIdx].quantity += quantity;
    } else {
      cart.items.push({ product: product._id as typeof cart.items[0]["product"], quantity });
    }

    await cart.save();
    const cartData = await buildCartResponse(req.user!.id);
    res.json(cartData);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/:productId", authenticate, async (req: AuthRequest, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user!.id });
    if (!cart) {
      res.status(404).json({ message: "Cart not found" });
      return;
    }

    const idx = cart.items.findIndex((item) => item.product.toString() === productId);
    if (idx === -1) {
      res.status(404).json({ message: "Item not in cart" });
      return;
    }

    if (quantity < 1) {
      cart.items.splice(idx, 1);
    } else {
      cart.items[idx].quantity = quantity;
    }

    await cart.save();
    const cartData = await buildCartResponse(req.user!.id);
    res.json(cartData);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:productId", authenticate, async (req: AuthRequest, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user!.id });
    if (!cart) {
      res.status(404).json({ message: "Cart not found" });
      return;
    }

    cart.items = cart.items.filter((item) => item.product.toString() !== productId) as typeof cart.items;
    await cart.save();
    const cartData = await buildCartResponse(req.user!.id);
    res.json(cartData);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/", authenticate, async (req: AuthRequest, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user!.id });
    if (cart) {
      cart.items = [] as typeof cart.items;
      await cart.save();
    }
    res.json({ items: [], total: 0 });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
