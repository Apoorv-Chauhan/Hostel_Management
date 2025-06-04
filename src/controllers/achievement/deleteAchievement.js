import Achievement from "../../models/achievementModel.js";
import fs from "fs";

export const deleteAchievement = async (req, res) => {
  try {
     if (!req.user || !["Admin", "Warden"].includes(req.user.role)) {
  return res.status(403).json({ error: "Access denied." });
  }  
  const { id } = req.params;

    const achievement = await Achievement.findById(id);
   


    if (!achievement) {
      return res.status(404).json({ error: "Achievement not found" });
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
