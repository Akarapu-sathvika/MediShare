const Medicine = require("../models/Medicine");

// ===============================
// 1. DONATE MEDICINE
// ===============================

const donateMedicine = async (req, res) => {
  try {
    const {
      medicineName,
      quantity,
      expiryDate,
      location
    } = req.body;

    // Validate input
    if (
      typeof medicineName !== "string" ||
      !medicineName.trim() ||
      typeof location !== "string" ||
      !location.trim() ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 1 ||
      typeof expiryDate !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(expiryDate)
    ) {
      return res.status(400).json({
        message: "Please enter valid medicine details"
      });
    }

    // Validate expiry date
    const expiry = new Date(`${expiryDate}T00:00:00Z`);

    if (
      Number.isNaN(expiry.getTime()) ||
      expiry.toISOString().slice(0, 10) !== expiryDate ||
      expiry <= new Date()
    ) {
      return res.status(400).json({
        message: "Medicine must have a valid future expiry date"
      });
    }

    // Save medicine to MongoDB
    const medicine = await Medicine.create({
      medicineName: medicineName.trim(),
      quantity: Number(quantity),
      expiryDate: expiry,
      location: location.trim(),
      donor: req.user.id
    });

    return res.status(201).json({
      message: "Medicine donation submitted successfully",
      medicine
    });

  } catch (error) {
    console.error("Donation error:", error.message);

    return res.status(500).json({
      message: "Server error while submitting donation"
    });
  }
};

// ===============================
// 2. GET AVAILABLE MEDICINES
// ===============================

const getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({
      expiryDate: { $gt: new Date() },
      quantity: { $gt: 0 }
    })
      .select("-__v")
      .sort({ createdAt: -1 });

    return res.status(200).json(medicines);

  } catch (error) {
    console.error("Fetch medicines error:", error.message);

    return res.status(500).json({
      message: "Unable to fetch medicines"
    });
  }
};
// Get medicines donated by the logged-in user
const getMyDonations = async (req, res) => {
  try {
    const donations = await Medicine.find({
      donor: req.user.id
    })
      .select("-__v")
      .sort({ createdAt: -1 });

    return res.status(200).json(donations);

  } catch (error) {
    console.error("My donations error:", error.message);

    return res.status(500).json({
      message: "Unable to fetch your donations"
    });
  }
};
// ===============================
// 3. EXPORT FUNCTIONS
// ===============================

module.exports = {
  donateMedicine,
  getMedicines,
  getMyDonations
};