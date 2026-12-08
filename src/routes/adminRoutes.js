import express from "express";

import {
  adminLogin,
  adminLogout,
  getAdminProfile,
} from "../controllers/adminController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", adminLogin);

router.post("/logout", adminLogout);

router.get("/profile", protectAdmin, getAdminProfile);

export default router;