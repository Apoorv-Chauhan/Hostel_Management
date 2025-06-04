import { Certificate } from "../../models/Certificate.js";

const deleteCertificate = async (req, res) => {
  try {
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only Admin can delete certificate",
      });
    }

    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid certificate id",
      });
    }

    const del = await Certificate.findByIdAndDelete(id);

    if (!del) {
      return res.status(400).json({
        success: false,
        message: "Certificate not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Certificate deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export default deleteCertificate;
