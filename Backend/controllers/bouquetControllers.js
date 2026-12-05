const cloudinary = require("../config/cloudinary");
const Bouquet = require("../models/Bouquet.js");
const asyncHandler = require("../utils/asyncHandler");

// CREATE BOUQUET
exports.createBouquet = asyncHandler(async (req, res) => {
  const {
    occasion,
    relationship,
    personality,
    flowers,
    addOns,
    message,
    sweetSentence,
    selectedBouquet,
    selectedCard,
    digitalBouquetUrl,
  } = req.body;

  const bouquet = await Bouquet.create({
    user: req.user.id,
    occasion,
    relationship,
    personality,
    flowers: flowers || [],
    addOns: addOns || [],
    message,
    sweetSentence: sweetSentence || "",
    selectedBouquet: selectedBouquet || null,
    selectedCard,
    digitalBouquetUrl: digitalBouquetUrl || null,
    status: "created",
  });

  res.status(201).json({
    success: true,
    message: "Bouquet saved successfully",
    bouquetId: bouquet._id,
    bouquet,
  });
});

// UPDATE ADD-ONS
exports.updateAddOns = asyncHandler(async (req, res) => {
  const bouquet = await Bouquet.findById(req.params.id);

  if (!bouquet) {
    const err = new Error("Bouquet not found");
    err.statusCode = 404;
    throw err;
  }

  if (bouquet.user.toString() !== req.user.id) {
    const err = new Error("Not authorized");
    err.statusCode = 403;
    throw err;
  }

  bouquet.addOns = req.body.addOns || [];
  bouquet.status = "customized";

  await bouquet.save();

  res.json({
    success: true,
    bouquet,
  });
});

// UPDATE MESSAGE
exports.updateMessage = asyncHandler(async (req, res) => {
  const bouquet = await Bouquet.findById(req.params.id);

  if (!bouquet) {
    const err = new Error("Bouquet not found");
    err.statusCode = 404;
    throw err;
  }

  if (bouquet.user.toString() !== req.user.id) {
    const err = new Error("Not authorized");
    err.statusCode = 403;
    throw err;
  }

  bouquet.message = req.body.message;
  bouquet.status = "customized";

  await bouquet.save();

  res.json({
    success: true,
    bouquet,
  });
});

// FINALIZE BOUQUET
exports.finalizeBouquet = asyncHandler(async (req, res) => {
  const bouquet = await Bouquet.findById(req.params.id);

  if (!bouquet) {
    const err = new Error("Bouquet not found");
    err.statusCode = 404;
    throw err;
  }

  if (bouquet.user.toString() !== req.user.id) {
    const err = new Error("Not authorized");
    err.statusCode = 403;
    throw err;
  }

  bouquet.status = "completed";

  await bouquet.save();

  res.json({
    success: true,
    bouquet,
  });
});

// GET MY BOUQUETS
exports.getMyBouquets = asyncHandler(async (req, res) => {
  const bouquets = await Bouquet.find({
    user: req.user.id,
  }).sort({ createdAt: -1 });

  res.json(bouquets);
});


// DELETE BOUQUET
exports.deleteBouquet = asyncHandler(async (req, res) => {
  const bouquet = await Bouquet.findById(req.params.id);

  if (!bouquet) {
    const err = new Error("Bouquet not found");
    err.statusCode = 404;
    throw err;
  }

  // Verify ownership
  if (bouquet.user.toString() !== req.user.id) {
    const err = new Error("Not authorized");
    err.statusCode = 403;
    throw err;
  }

  // Delete selected AI image from Cloudinary
  const publicId = bouquet.selectedBouquet?.publicId;

  if (publicId) {
    try {
      const result = await cloudinary.uploader.destroy(publicId);

      if (result.result !== "ok" && result.result !== "not found") {
        throw new Error("Cloudinary could not delete the image");
      }
    } catch (error) {
      console.error("Cloudinary deletion failed:", error);

      const err = new Error("Failed to delete bouquet image");
      err.statusCode = 500;
      throw err;
    }
  }

  // Delete bouquet from MongoDB
  await Bouquet.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "Bouquet and selected image deleted successfully",
  });
});
