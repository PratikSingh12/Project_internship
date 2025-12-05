const express = require("express");
const { registerUser, loginUser } = require("../controllers/userController");

const router = express.Router();

// Register
router.post("/signup", registerUser);

// Login
router.post("/login", loginUser);

module.exports = router;
