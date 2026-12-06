const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth'); // Match existing filename
const {
  createSavedItem,
  getSavedItems,
  getSavedItemById,
  deleteSavedItem,
  toggleFavourite,
} = require('../controllers/savedItemController');

router.use(authMiddleware);

router.post('/', createSavedItem);
router.get('/', getSavedItems);
router.get('/:id', getSavedItemById);
router.delete('/:id', deleteSavedItem);
router.patch('/:id/favourite', toggleFavourite);

module.exports = router;