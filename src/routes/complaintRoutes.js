import {
  addComplaint,
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
  changeComplaintStatus,
} from "../controllers/complaint/complaintController.js";

import express from "express";
import protect from "../utils/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/add", addComplaint);
router.get("/", getAllComplaints);
router.put("/update/:id", updateComplaint);
router.delete("/:id", deleteComplaint);

router.put("/change_status/:id", protect, changeComplaintStatus);

export { router as complaintRoutes };
