import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import pokemonRoutes from "./routes/pokemons";
import User from "./models/User";
import { authenticateToken } from "./middleware/auth";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// Allow CORS from all origins (for development)
// In production, you should restrict this to specific origins
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/pokemons", authenticateToken, pokemonRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Connect to MongoDB
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/pokedex";

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log("Connected to MongoDB");

    // Create default user if it doesn't exist
    try {
      const existingUser = await User.findOne({ username: "admin" });
      if (!existingUser) {
        const defaultUser = new User({
          username: "admin",
          password: "admin",
        });
        await defaultUser.save();
        console.log("Default user created: username=admin, password=admin");
      }
    } catch (error) {
      console.error("Error creating default user:", error);
    }

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  });
