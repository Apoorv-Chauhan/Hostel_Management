import express from "express";
import protect from "../utils/authMiddleware.js";

import { default as addComplaint } from "../controllers/complaint/addComplaint.js";
import { default as getAllComplaints } from "../controllers/complaint/getAllComplaints.js";
import { default as updateComplaint } from "../controllers/complaint/updateComplaint.js";
import { default as deleteComplaint } from "../controllers/complaint/deleteComplaint.js";
import { default as changeComplaintStatus } from "../controllers/complaint/changeComplaintStatus.js";

const router = express.Router();

// All routes require authentication middleware
router.use(protect);

router.post("/add", addComplaint);
router.get("/", getAllComplaints);
router.put("/update/:id", updateComplaint);
router.delete("/:id", deleteComplaint);
router.put("/change_status/:id", changeComplaintStatus);

export { router as complaintRoutes };

