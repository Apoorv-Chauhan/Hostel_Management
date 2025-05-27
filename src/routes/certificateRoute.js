import express from "express";
import {
  addCertificate,
  getAllCertificates,
  updateCertificate,
  deleteCertificate,
} from "../controllers/certificate/certificateControllers.js";

const router = express.Router();

router.post("/add", addCertificate);
router.get("/", getAllCertificates);
router.patch("/:id", updateCertificate);
router.delete("/:id", deleteCertificate);

export { router as certificateRoutes };
