import Achievement from "../../models/achievementModel.js";
import fs from "fs";

export const deleteAchievement = async (req, res) => {
  try {
    const { role, branchName } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({ success: false, message: "Access Denied: Admins and Wardens Only" });
    }
    
  const { id } = req.params;

    const achievement = await Achievement.findById(id);
 
    if (!achievement) {
      return res.status(404).json({ error: "Achievement not found" });
    }
    if (role === "Warden" && achievement.branch !== branchName) {
      return res.status(403).json({
        error: "Wardens can only delete achievements from their own branch.",
      });
    }


    // Delete photo from filesystem
    if (achievement.photo && fs.existsSync(achievement.photo)) {
      fs.unlinkSync(achievement.photo);
    }

    await Achievement.findByIdAndDelete(id);

    res.status(200).json({ message: "Achievement deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
