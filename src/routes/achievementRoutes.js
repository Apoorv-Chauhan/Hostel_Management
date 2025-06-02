// import express from "express";
// import { addAchievement } from "../controllers/achievement/addAchievement.js";
// import { deleteAchievement } from "../controllers/achievement/deleteAchievement.js";
// import { updateAchievement } from "../controllers/achievement/updateAchievement.js";

// const achievementRoutes = express.Router();

// achievementRoutes.post("/add", addAchievement);
// achievementRoutes.delete("/delete/:id", deleteAchievement);
// achievementRoutes.put("/update/:id", updateAchievement);

// export default achievementRoutes;

import express from "express";
import { addAchievement } from "../controllers/achievement/addAchievement.js";
import { deleteAchievement } from "../controllers/achievement/deleteAchievement.js";
import { updateAchievement } from "../controllers/achievement/updateAchievement.js";
import { getAchievements } from "../controllers/achievement/getAchievements.js"; // ✅ import this

const achievementRoutes = express.Router();

achievementRoutes.post("/add", addAchievement);
achievementRoutes.delete("/delete/:id", deleteAchievement);
achievementRoutes.put("/update/:id", updateAchievement);
achievementRoutes.get("/all", getAchievements); // ✅ add this route

export default achievementRoutes;

