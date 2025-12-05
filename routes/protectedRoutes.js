// routes/protectedRoutes.js
const express = require("express");
const isLoggedIn = require("../middleware/authMiddleware");

const router = express.Router();

// Example protected route
router.get("/profile", isLoggedIn, (req, res) => {
    res.json({
        message: "This is a protected profile route!",
        email: req.headers.email || null,
    });
});

module.exports = router;
