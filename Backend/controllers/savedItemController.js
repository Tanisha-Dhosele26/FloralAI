
const mongoose = require("mongoose");
const SavedItem = require("../models/SavedItem");

const ALLOWED_TYPES = [
  "bouquet",
  "festival_card",
  "occasion_card",
];

// POST /api/saved-items
exports.createSavedItem = async (req, res) => {
  try {
    const { type, title, imageUrl, sourceRefId, metadata } = req.body;

    if (!type || !ALLOWED_TYPES.includes(type)) {
      return res.status(400).json({
        success: false,
        message: `Invalid type. Must be one of: ${ALLOWED_TYPES.join(", ")}`,
      });
    }

    if (!title || !imageUrl) {
      return res.status(400).json({
        success: false,
        message: "title and imageUrl are required",
      });
    }

    const savedItem = await SavedItem.create({
      userId: req.user.id,
      type,
      title,
      imageUrl,
      sourceRefId: sourceRefId || null,
      metadata: metadata || {},
    });

    return res.status(201).json({
      success: true,
      data: savedItem,
    });

  } catch (error) {
    console.error("CREATE SAVED ITEM ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save item",
      error: error.message,
    });
  }
};

// GET /api/saved-items
exports.getSavedItems = async (req, res) => {
  try {
    const {
      type,
      favourite,
      page = 1,
      limit = 10,
    } = req.query;

    const query = {
      userId: req.user.id,
    };

    if (type) {
      if (!ALLOWED_TYPES.includes(type)) {
        return res.status(400).json({
          success: false,
          message: `Invalid filter type. Allowed: ${ALLOWED_TYPES.join(", ")}`,
        });
      }

      query.type = type;
    }

    if (favourite === "true") {
      query.isFavourite = true;
    } else if (favourite === "false") {
      query.isFavourite = false;
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(
      50,
      Math.max(1, parseInt(limit, 10) || 10)
    );

    const skip = (pageNum - 1) * limitNum;

    const [items, totalItems] = await Promise.all([
      SavedItem.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .lean(),

      SavedItem.countDocuments(query),
    ]);

    return res.status(200).json({
      success: true,
      data: items,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(totalItems / limitNum),
        totalItems,
        limit: limitNum,
      },
    });

  } catch (error) {
    console.error("GET SAVED ITEMS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve saved items",
      error: error.message,
    });
  }
};

// GET /api/saved-items/:id
exports.getSavedItemById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid item ID",
      });
    }

    const item = await SavedItem.findOne({
      _id: id,
      userId: req.user.id,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Saved item not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });

  } catch (error) {
    console.error("GET SAVED ITEM ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Error fetching saved item",
      error: error.message,
    });
  }
};

// DELETE /api/saved-items/:id
exports.deleteSavedItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid item ID",
      });
    }

    const deleted = await SavedItem.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Saved item not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Saved item removed successfully",
    });

  } catch (error) {
    console.error("DELETE SAVED ITEM ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete saved item",
      error: error.message,
    });
  }
};

// PATCH /api/saved-items/:id/favourite
exports.toggleFavourite = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid item ID",
      });
    }

    const item = await SavedItem.findOne({
      _id: id,
      userId: req.user.id,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Saved item not found",
      });
    }

    item.isFavourite = !item.isFavourite;

    await item.save();

    return res.status(200).json({
      success: true,
      data: item,
    });

  } catch (error) {
    console.error("TOGGLE FAVOURITE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update favourite status",
      error: error.message,
    });
  }
};
