import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import Inquiry from "../models/Inquiry.js";

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again in a few minutes." },
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(30)
    .regex(/^[+\d][\d\s\-()]+$/, "Phone can only contain digits, spaces, + - ( )"),
  email: z.string().trim().email("Invalid email").max(160).optional().or(z.literal("")),
  product: z.string().trim().max(120).optional(),
  quantity: z.string().trim().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
  // Honeypot: real users never fill this
  website: z.string().max(0).optional(),
});

router.post("/", limiter, async (req, res, next) => {
  try {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      const errors = parsed.error.issues.map((i) => ({ field: i.path[0], message: i.message }));
      return res.status(400).json({ error: "Validation failed", errors });
    }
    const { website, ...data } = parsed.data;
    if (globalThis.__dbConnected) {
      await Inquiry.create(data);
    } else {
      console.log("[inquiry - DB not connected]", data);
    }
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
