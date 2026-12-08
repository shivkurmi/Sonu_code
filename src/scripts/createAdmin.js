
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import validator from "validator";

import Admin from "../models/admin.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !validator.isEmail(ADMIN_EMAIL || "")) {
      throw new Error("Valid admin name and email are required");
    }

    if (!ADMIN_PASSWORD || ADMIN_PASSWORD.length < 6) {
      throw new Error("Admin password must be at least 12 characters");
    }

    const existingAdmin = await Admin.findOne({
      email: ADMIN_EMAIL,
    });

    if (existingAdmin) {
      return;
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    await Admin.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      password: hashedPassword,
      role: "ADMIN",
    });

  } catch (error) {
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
