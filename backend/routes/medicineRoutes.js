const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
  donateMedicine,
  getMedicines,
  getMyDonations
} = require("../controllers/medicineController");

const router = express.Router();

// Donate medicine
router.post("/donate", protect, donateMedicine);

// Get user's own donations
router.get("/my-donations", protect, getMyDonations);

// Get available medicines
router.get("/", protect, getMedicines);

module.exports = router;