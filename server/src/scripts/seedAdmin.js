import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/user.model.js";

const name = process.env.ADMIN_NAME?.trim();
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const seedAdmin = async () => {
    if (!name || !email || !password) {
        throw new Error("ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required");
    }

    if (name.length < 2 || name.length > 50) {
        throw new Error("ADMIN_NAME must be between 2 and 50 characters");
    }

    if (!emailPattern.test(email)) {
        throw new Error("ADMIN_EMAIL must be a valid email address");
    }

    if (password.length < 8) {
        throw new Error("ADMIN_PASSWORD must be at least 8 characters");
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
        throw new Error("ADMIN_PASSWORD must not exceed 72 bytes");
    }

    await connectDB();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        if (existingUser.role === "admin") {
            console.log(`Administrator ${email} already exists. Skipping creation.`);
            return;
        }

        throw new Error(`A regular user with email ${email} already exists. No changes were made.`);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
        name,
        email,
        password: hashedPassword,
        role: "admin"
    });

    console.log(`Administrator ${email} created successfully.`);
};

try {
    await seedAdmin();
} catch (error) {
    console.error(`Admin seeding failed: ${error.message}`);
    process.exitCode = 1;
} finally {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close();
    }
}
