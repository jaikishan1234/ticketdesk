import mongoose from "mongoose";
import config from "./env.js";

const connectDB = async () => {
    await mongoose.connect(config.MONGODB_URI);
    console.log("MongoDB connected successfully");
};

export default connectDB;