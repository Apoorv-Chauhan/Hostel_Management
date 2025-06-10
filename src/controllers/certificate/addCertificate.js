import { Certificate } from "../../models/Certificate.js";

const addCertificate = async (req, res) => {
  try {
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only Admin can add certificate",
      });
    }

    const {
      certificate_name,
      certificate_no,
      branchName,
      remainder_date,
      renewal_date,
    } = req.body;

    if (
      !certificate_name?.trim() ||
      !certificate_no?.trim() ||
      !branchName?.trim() ||
      !remainder_date?.trim() ||
      !renewal_date?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the required fields",
      });
    }

    const existingCertificate = await Certificate.findOne({ certificate_no });

    if (existingCertificate) {
      return res.status(400).json({
        success: false,
        message: "Certificate already exists.",
      });
    }

    const result = await Certificate.create({
      certificate_name,
      certificate_no,
      branchName,
      remainder_date,
      renewal_date,
    });

    if (!result) {
      return res.status(400).json({
        success: false,
        message: "Certificate not added",
      });
    }

    res.status(200).json({
      success: true,
      message: "Certificate added successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default addCertificate;
