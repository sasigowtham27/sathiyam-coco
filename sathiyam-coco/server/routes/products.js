import { Router } from "express";
import Product from "../models/Product.js";
import { seedProducts } from "../data/products.js";

const router = Router();
const dbReady = () => globalThis.__dbConnected === true;

router.get("/", async (_req, res, next) => {
  try {
    if (!dbReady()) return res.json(seedProducts);
    const docs = await Product.find({ active: true }).sort({ createdAt: 1 }).lean();
    // Convert Map-backed specs to plain objects for JSON
    const products = docs.map((d) => ({ ...d, specs: d.specs ? Object.fromEntries(Object.entries(d.specs)) : {} }));
    res.json(products.length ? products : seedProducts);
  } catch (err) {
    next(err);
  }
});

export default router;
