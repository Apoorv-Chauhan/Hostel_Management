import { Payroll } from "../../../models/Payroll.js";

const getAllPayrolls = async (req, res) => {
  try {
    if (req.user.role.toLowerCase().trim() !== "admin") {
      return res.status(403).json({
        success: "false",
        message: "only Admin can get payroll data",
      });
    }

    const result = await Payroll.find({});
    if (!result) {
      return res
        .status(400)
        .json({ success: false, message: "No Payrolls found" });
    }

    return res.status(200).json({
      success: true,
      message: "Payrolls retrieved successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export default getAllPayrolls;
