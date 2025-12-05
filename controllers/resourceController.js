const Resource = require("../models/resourceModel");

// ➤ ADD RESOURCE
async function addResource(req, res) {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const resource = await Resource.create({
      title,
      description,
      createdBy: req.headers.email,
    });

    res.status(201).json({ message: "Resource added", data: resource });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
}

// ➤ GET ALL RESOURCES OF LOGGED USER
async function getResources(req, res) {
  try {
    const email = req.headers.email;
    const data = await Resource.find({ createdBy: email });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
}

// ➤ GET SINGLE RESOURCE
async function getResourceById(req, res) {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    if (resource.createdBy !== req.headers.email) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
}

// ➤ UPDATE RESOURCE
async function updateResource(req, res) {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    if (resource.createdBy !== req.headers.email) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await Resource.findByIdAndUpdate(req.params.id, req.body);

    res.json({ message: "Resource updated" });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
}

// ➤ DELETE RESOURCE
async function deleteResource(req, res) {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: "Resource not found" });
    }

    if (resource.createdBy !== req.headers.email) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await Resource.findByIdAndDelete(req.params.id);

    res.json({ message: "Resource deleted" });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  addResource,
  getResources,
  getResourceById,
  updateResource,
  deleteResource
};
