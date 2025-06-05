import { Payroll } from "../../../models/Payroll.js";

const deletePayroll = async (req, res) => {
  try {
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res.status(403).json({
        success: "false",
        message: "only Admin can delete payroll",
      });
    }

    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Payroll id" });
    }

    const del = await Payroll.findByIdAndDelete(id);

    if (!del) {
      return res
        .status(400)
        .json({ success: false, message: "Payroll not found" });
    }

    res.status(200).json({
      success: true,
      message: "Payroll deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export default deletePayroll;
