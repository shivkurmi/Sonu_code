import express from "express";
import sendMessage from "../controllers/smsController.js";
const router = express.Router();

router.post("/send", sendMessage);

export default router;