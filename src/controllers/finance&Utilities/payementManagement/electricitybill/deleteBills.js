import mongoose from "mongoose";
import ElectricityBill from "../../../../models/ElectricityBill.js";

const deleteElectricityBillById = async (req, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins Only",
      });
    }

    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Electricity bill ID is required." });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid electricity bill ID format." });
    }

    const deletedBill = await ElectricityBill.findByIdAndDelete(id);

    if (!deletedBill) {
      return res.status(404).json({ success: false, message: "Electricity bill not found." });
    }

    res.status(200).json({
      success: true,
      message: "Electricity bill deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting electricity bill:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default deleteElectricityBillById;
