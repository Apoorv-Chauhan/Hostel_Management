import mongoose from "mongoose";
import roomRent from "../../../../models/roomRent.js";

const deleteRoomsRent = async (req, res) => {
  try {
    const { role } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Only Admins and Wardens can delete room rents",
      });
    }
    let branchName;

    if(role==="Admin"){
       branchName=req.body;
    }
    else{
      branchName=req.user.branchName;
    }

    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Room rent ID is required." });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid room rent ID format." });
    }

    const recordToDelete = await roomRent.findById(id);

    if (!recordToDelete) {
      return res.status(404).json({ success: false, message: "Room rent record not found." });
    }

    // Branch check for Warden
    if (role === "Warden" && recordToDelete.branchName !== branchName) {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Cannot delete room rents from other branches",
      });
    }

    await roomRent.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Room rent record deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting room rent:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export default deleteRoomsRent;
