import Achievement from "../../models/achievementModel.js";

export const getAchievements = async (req, res) => {
  try {
     const { role, branchName } = req.user;

    if (role !== "Admin" && role !== "Warden") {
      return res.status(403).json({ success: false, message: "Access Denied: Admins and Wardens Only" });
    }

    let achievements;

    if (role === "Admin") {
      achievements = await Achievement.find().sort({ createdAt: -1 });
    } else {
      achievements = await Achievement.find({ branch: branchName }).sort({ createdAt: -1 });
    } 
    
    res.status(200).json(achievements);
  

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
