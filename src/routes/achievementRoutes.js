
import express from "express";
import { addAchievement } from "../controllers/achievement/addAchievement.js";
import { deleteAchievement } from "../controllers/achievement/deleteAchievement.js";
import { updateAchievement } from "../controllers/achievement/updateAchievement.js";
import { getAchievements } from "../controllers/achievement/getAchievements.js"; 
import protect from "../utils/authMiddleware.js";



const achievementRoutes = express.Router();

achievementRoutes.post("/add",protect, addAchievement );
achievementRoutes.delete("/delete/:id",protect, deleteAchievement);
achievementRoutes.put("/update/:id",protect, updateAchievement);
achievementRoutes.get("/all",protect, getAchievements); 

export default achievementRoutes;

