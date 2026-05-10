import { Router } from "express";
import { prisma } from "../db.js";

const router = Router();

router.get("/users", async (req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      include: { orders: true },
    });
    res.json(users);
  } catch (error) {
    next(error);
  }
});

router.post("/users", async (req, res, next) => {
  try {
    const user = await prisma.user.create({
      data: req.body,
    });
    res.json(user);
  } catch (error) {
    next(error);
  }
});

export default router;
