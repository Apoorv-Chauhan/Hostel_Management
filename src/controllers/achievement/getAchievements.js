import Achievement from "../../models/achievementModel.js";

export const getAchievements = async (req, res) => {
  try {
     if (!req.user || !["Admin", "Warden"].includes(req.user.role)) {
  return res.status(403).json({ error: "Access denied." });
     }
    const achievements = await Achievement.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json(achievements);
  

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
