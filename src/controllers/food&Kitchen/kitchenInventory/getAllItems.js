import Inventory from "../../../models/inventory.js";

const getAllItems = async (req, res) => {
  try {
    if (req.user.role !== "Admin" && req.user.role !== "Chef") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins or Chefs Only",
      });
    }

    const items = await Inventory.find().sort({ date: -1 });

    res.status(200).json({ success: true, items });
  } catch (error) {
    console.error("Get all inventory items error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default getAllItems;
