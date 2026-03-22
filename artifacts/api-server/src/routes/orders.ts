import { Router } from "express";
import { Order } from "../models/Order.js";
import { Cart } from "../models/Cart.js";
import { Product } from "../models/Product.js";
import { authenticate, type AuthRequest } from "../middleware/auth.js";

const router = Router();

function formatOrder(order: InstanceType<typeof Order>) {
  return {
    id: order._id.toString(),
    user: order.user.toString(),
    items: order.items.map((item) => {
      const product = item.product as InstanceType<typeof Product>;
      const isPopulated = product && typeof product === "object" && "name" in product;
      return {
        product: isPopulated
          ? {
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
            }
          : { id: item.product.toString(), name: "", description: "", price: item.price, category: "", image: "", stock: 0, rating: 0, numReviews: 0, createdAt: new Date() },
        quantity: item.quantity,
        price: item.price,
      };
    }),
    shippingAddress: order.shippingAddress,
    totalPrice: order.totalPrice,
    status: order.status,
    createdAt: order.createdAt,
  };
}

router.get("/", authenticate, async (req: AuthRequest, res) => {
  try {
    const orders = await Order.find({ user: req.user!.id }).populate("items.product").sort({ createdAt: -1 });
    res.json(orders.map(formatOrder));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", authenticate, async (req: AuthRequest, res) => {
  try {
    const { shippingAddress } = req.body;
    if (!shippingAddress) {
      res.status(400).json({ message: "Shipping address is required" });
      return;
    }

    const cart = await Cart.findOne({ user: req.user!.id }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      res.status(400).json({ message: "Cart is empty" });
      return;
    }

    let totalPrice = 0;
    const orderItems = cart.items.map((item) => {
      const product = item.product as InstanceType<typeof Product>;
      const price = product.price;
      totalPrice += price * item.quantity;
      return {
        product: product._id,
        quantity: item.quantity,
        price,
      };
    });

    const order = new Order({
      user: req.user!.id,
      items: orderItems,
      shippingAddress,
      totalPrice,
      status: "pending",
    });

    await order.save();
    await order.populate("items.product");

    cart.items = [] as typeof cart.items;
    await cart.save();

    res.status(201).json(formatOrder(order));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", authenticate, async (req: AuthRequest, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params["id"],
      user: req.user!.id,
    }).populate("items.product");

    if (!order) {
      res.status(404).json({ message: "Order not found" });
      return;
    }

    res.json(formatOrder(order));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
