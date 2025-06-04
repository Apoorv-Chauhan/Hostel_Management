import express from "express";
import addCertificate from "../controllers/certificate/addCertificate.js";
import getAllCertificates from "../controllers/certificate/getAllCertificates.js";
import updateCertificate from "../controllers/certificate/updateCertificate.js";
import deleteCertificate from "../controllers/certificate/deleteCertificate.js";
import protect from "../utils/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/add", addCertificate);
router.get("/", getAllCertificates);
router.put("/update/:id", updateCertificate);
router.delete("/delete/:id", deleteCertificate);

export { router as certificateRoutes };
