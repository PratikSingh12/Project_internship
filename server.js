const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const resourceRoutes = require("./routes/resourceRoutes");

const app = express();

// JSON body parsing
app.use(express.json());

// Connect to database
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("Backend + Database working!");
});

// User routes (register + login)
app.use("/api/user", userRoutes);

// Protected test routes
app.use("/api/protected", protectedRoutes);

// ⭐ Resource CRUD routes (NEW – Day 4)
app.use("/api/resource", resourceRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
