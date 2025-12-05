const express = require("express");
const { addResource, getResources, getResourceById, updateResource, deleteResource } =
  require("../controllers/resourceController");
const isLoggedIn = require("../middleware/authMiddleware");

const router = express.Router();

// Create
router.post("/add", isLoggedIn, addResource);

// Read all
router.get("/", isLoggedIn, getResources);

// Read single
router.get("/:id", isLoggedIn, getResourceById);

// Update
router.put("/:id", isLoggedIn, updateResource);

// Delete
router.delete("/:id", isLoggedIn, deleteResource);

module.exports = router;
