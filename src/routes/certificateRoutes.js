import express from "express";
import {
  addCertificate,
  getAllCertificates,
  updateCertificate,
  deleteCertificate,
} from "../controllers/certificate/certificateControllers.js";

import protect from "../utils/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/add", addCertificate);
router.get("/", getAllCertificates);
router.put("/:id", updateCertificate);
router.delete("/:id", deleteCertificate);

export { router as certificateRoutes };
