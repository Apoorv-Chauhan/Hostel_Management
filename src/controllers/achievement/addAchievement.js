import Achievement from "../../models/achievementModel.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = 'uploads/achievements';
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage }).single("photo");



export const addAchievement = (req, res) => {
  if (!req.user || !["Admin", "Warden"].includes(req.user.role)) {
    return res.status(403).json({ error: "Access denied. Only admin or warden can add achievements." });
  }

  upload(req, res, async function (err) {
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    const { date, name, branch, position } = req.body;
    if (!date || !name || !branch || !position || !req.file) {
      return res.status(400).json({ error: "All fields are required." });
    }

      if (req.user.role === "Warden" && req.user.branchName !== branch) {
      return res.status(403).json({ error: "Wardens can only add achievements for their own branch." });
    }
    
    try {
      const achievement = new Achievement({
        date,
        name,
        branch,
        position,
        photo: req.file.path,
      });

      await achievement.save();
      res.status(201).json({ message: "Achievement added successfully", achievement });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
};
