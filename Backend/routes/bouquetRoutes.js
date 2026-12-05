
const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  createBouquet,
  updateAddOns,
  updateMessage,
  finalizeBouquet,
  getMyBouquets,
  deleteBouquet,
} = require("../controllers/bouquetControllers");

const {
  generateBouquetImages,
} = require("../controllers/bouquetImageController");

// All routes require authentication
router.use(auth);

// CREATE BOUQUET
router.post("/", createBouquet);

// GET MY BOUQUETS
router.get("/my", getMyBouquets);

// GENERATE THREE AI BOUQUET DESIGNS
router.post("/generate-images", generateBouquetImages);

// UPDATE ADD-ONS
router.put("/:id/addons", updateAddOns);

// UPDATE MESSAGE
router.put("/:id/message", updateMessage);

// FINALIZE BOUQUET
router.put("/:id/finalize", finalizeBouquet);

// DELETE BOUQUET
router.delete("/:id", deleteBouquet);

module.exports = router;


