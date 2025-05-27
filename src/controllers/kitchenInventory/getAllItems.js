import Inventory from "../../models/inventory.js";

const getAllItems = async (req, res) => {
  try {
    const items = await Inventory.find().sort({ date: -1 }); // optionally sorted by date descending

    res.status(200).json({ success: true, items });
  } catch (error) {
    console.error("Get all inventory items error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default getAllItems;
