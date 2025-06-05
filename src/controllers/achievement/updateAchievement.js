import Achievement from "../../models/achievementModel.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = 'uploads/achievements';

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage }).single("photo");

export const updateAchievement = (req, res) => {
  upload(req, res, async function (err) {
    if (err) return res.status(400).json({ error: err.message });

    const { id } = req.params;
    const { date, name, branch, position } = req.body;

    try {
      if (!req.user || !["Admin", "Warden"].includes(req.user.role)) {
  return res.status(403).json({ error: "Access denied." });
      }
      const achievement = await Achievement.findById(id);


      if (!achievement) return res.status(404).json({ error: "Achievement not found" });

      // If new photo uploaded, delete old one
      if (req.file) {
        if (achievement.photo && fs.existsSync(achievement.photo)) {
          fs.unlinkSync(achievement.photo);
        }
        achievement.photo = req.file.path;
      }

      achievement.date = date || achievement.date;
      achievement.name = name || achievement.name;
      achievement.branch = branch || achievement.branch;
      achievement.position = position || achievement.position;

      await achievement.save();
      res.status(200).json({ message: "Achievement updated", achievement });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
};
