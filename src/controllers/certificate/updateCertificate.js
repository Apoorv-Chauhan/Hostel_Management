import { Certificate } from "../../models/Certificate.js";

const updateCertificate = async (req, res) => {
  try {
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only Admin can update certificate",
      });
    }

    const { id } = req.params;
    const updateData = req.body;

    if (!updateData || !id) {
      return res.status(400).json({
        success: false,
        message: "Invalid request or certificate id",
      });
    }

    if (updateData?.certificate_no) {
      const existingCertificate = await Certificate.findOne({
        certificate_no: updateData.certificate_no,
      });

      if (existingCertificate) {
        return res.status(400).json({
          success: false,
          message: "Certificate number already exists",
        });
      }
    }

    const update = await Certificate.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    if (!update) {
      return res.status(400).json({
        success: false,
        message: "Certificate not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Certificate updated successfully",
      data: update,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default updateCertificate;
