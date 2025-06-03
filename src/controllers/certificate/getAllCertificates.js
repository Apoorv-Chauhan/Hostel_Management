import { Certificate } from "../../models/Certificate.js";

const getAllCertificates = async (req, res) => {
  try {
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only Admin can get certificate"
      });
    }

    const result = await Certificate.find({});
    if (!result) {
      return res.status(400).json({
        success: false,
        message: "No certificates found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Certificates retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default getAllCertificates;
